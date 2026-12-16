from pathlib import Path
import sys
import unittest
from tempfile import TemporaryDirectory
from unittest.mock import patch
from bs4 import BeautifulSoup

sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'tools'))
import build_site as b

class RendererTests(unittest.TestCase):
    def setUp(self):
        self.docs={'target':{'meta':{'title':'Target note'}}}

    def test_asset_version_is_stable_across_checkout_line_endings(self):
        with TemporaryDirectory() as directory, patch.object(b,'ROOT',Path(directory)):
            stylesheet=Path(directory)/'styles.css'
            stylesheet.write_bytes(b'body {\n  color: #333;\n}\n')
            version=b.asset('styles.css')
            stylesheet.write_bytes(b'body {\r\n  color: #333;\r\n}\r\n')
            self.assertEqual(version,b.asset('styles.css'))
            stylesheet.write_bytes(b'body {\n  color: #444;\n}\n')
            self.assertNotEqual(version,b.asset('styles.css'))

    def test_wrapped_and_code_aliases_are_single_links(self):
        source='[[target|A wrapped\nlabel]] and [[target|`η_f · f_b`]]'
        result=b.wiki_links(source,self.docs)
        html=b.MD.render(result)
        soup=BeautifulSoup(html,'html.parser')
        self.assertEqual([a['href'] for a in soup.find_all('a')],['target.html','target.html'])
        self.assertIn('A wrapped\nlabel',soup.get_text())
        self.assertIsNotNone(soup.find('a').find_next('a').find('code'))

    def test_table_aliases_do_not_split_columns(self):
        source='| Item | Value |\n|---|---|\n| [[target\\|Display]] | 4 |\n'
        soup=BeautifulSoup(b.MD.render(b.wiki_links(source,self.docs)),'html.parser')
        self.assertEqual(len(soup.select('tbody tr td')),2)
        self.assertEqual(soup.select_one('td a').get_text(),'Display')

    def test_code_examples_remain_literal(self):
        source='`[[target]]`\n\n```\n[[target]]\n```\n'
        self.assertEqual(b.wiki_links(source,self.docs),source)

    def test_unknown_links_fail_instead_of_disappearing(self):
        with self.assertRaises(ValueError):b.wiki_links('[[missing]]',self.docs)

    def test_callouts_and_duplicate_headings_keep_text_and_unique_ids(self):
        doc={'body':'# Source title\n\n## Evidence\n\nA finding.\n\n> [!warning] Limited capture.\n> Keep this detail.\n\n## Evidence\n\nAnother finding.'}
        b.render_doc(doc,self.docs)
        soup=BeautifulSoup(doc['html'],'html.parser')
        self.assertEqual([h['id'] for h in soup.find_all('h2')],['evidence','evidence-1'])
        self.assertIn('Limited capture.',soup.get_text())
        self.assertIn('Keep this detail.',soup.get_text())
        self.assertEqual(soup.select_one('.callout-label').text,'Warning')

    def test_footer_carries_the_educational_notice_and_a_named_link(self):
        for prefix in ('', '../'):
            soup=BeautifulSoup(b.footer(prefix),'html.parser')
            notice=soup.select_one('.site-notice')
            self.assertIsNotNone(notice)
            text=notice.get_text(' ',strip=True)
            self.assertIn('educational research library', text)
            self.assertIn('Not professional, financial, investment, or engineering advice', text)
            self.assertIn('not a service', text)
            link=notice.find('a')
            self.assertEqual(link.get_text(strip=True),'Read the notices')
            self.assertEqual(link['href'], f'{prefix}method.html#notices')

    def test_raw_html_and_script_links_are_not_executable(self):
        doc={'body':'<script>alert(1)</script>\n\n[bad](javascript:alert(1))'}
        b.render_doc(doc,self.docs)
        soup=BeautifulSoup(doc['html'],'html.parser')
        self.assertIsNone(soup.find('script'))
        self.assertFalse(any(a.get('href','').startswith('javascript:') for a in soup.find_all('a')))

class ImportTests(unittest.TestCase):
    def test_refused_import_changes_nothing(self):
        import import_wiki
        with TemporaryDirectory() as directory:
            root=Path(directory)/'site';vault=Path(directory)/'vault'
            for folder in import_wiki.FOLDERS:
                (vault/'wiki'/folder).mkdir(parents=True)
                (vault/'wiki'/folder/'note.md').write_text('---\ntitle: New\nupdated: 2026-12-01\n---\nNew text.\n',encoding='utf-8')
            (root/'tools').mkdir(parents=True)
            manifest=root/'tools/library-manifest.json';manifest.write_text('{}\n',encoding='utf-8')
            existing=root/'research/concepts/note.md';existing.parent.mkdir(parents=True)
            existing.write_text('original\n',encoding='utf-8')
            stale=root/'research/concepts/removed-upstream.md';stale.write_text('stale\n',encoding='utf-8')
            with patch.object(import_wiki,'ROOT',root),patch.object(sys,'argv',['import_wiki.py',str(vault)]):
                with self.assertRaises(SystemExit):import_wiki.main()
            self.assertEqual(existing.read_text(encoding='utf-8'),'original\n')
            self.assertEqual(manifest.read_text(encoding='utf-8'),'{}\n')
            self.assertFalse((root/'research/entities').exists())

if __name__=='__main__':unittest.main()
