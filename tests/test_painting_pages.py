"""Painting service, truthful media and crawlable snapshot regressions.

The image hashes pin the visually reviewed files. Reinspect all photos for
privacy before changing a hash; metadata checks cannot detect visible numbers.
"""

import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest
import xml.etree.ElementTree as ET

from tests.test_room_cleanup_photo import Snapshot, jpeg_headers

ROOT = Path(__file__).resolve().parents[1]
FRONTEND = ROOT / 'frontend'
SRC = FRONTEND / 'src'
PUBLIC = FRONTEND / 'public'
ORIGIN = 'https://www.maintainitbandits.com'
CONTENT = json.loads((SRC / 'data/paintingServices.json').read_text())
PROJECTS = json.loads((SRC / 'data/paintingProjects.json').read_text())
EXTERIOR_PROJECTS = json.loads((SRC / 'data/exteriorPaintingProjects.json').read_text())
AREAS = json.loads((SRC / 'data/makeReadyContent.json').read_text())['areas']
SLUGS = ('interior-painting', 'exterior-painting')


class PaintingPagesTests(unittest.TestCase):
    def test_reviewed_photos_and_illustration_are_metadata_free(self):
        media = {
            'interior-painting-kitchen-living.jpg': ((1320, 711), '08268d4c5e51d4ad6404abfd72647da6cd58172fab1a567317314206ca36a5cf'),
            'interior-painting-hallway.jpg': ((1320, 964), '3c25ff02271c3d12bcb01dce9d0ddd75fd0b129981b6d615007823d4bdbedd29'),
            'interior-painting-bathroom.jpg': ((1320, 966), '2e0869c83b9ae4be57813fcb36f605bf1b0a58e05b7758ba61d060158a8dd5f2'),
            'interior-painting-living-room.jpg': ((1320, 721), 'c4f8064abf529af3957cfe6d98586f90bd385c1b174f8547587e4f7c37ba6ea9'),
            'interior-painting-bedroom.jpg': ((1320, 721), '189800d36fe95635b11cee3e17c21c7e54681cff2e48234799d86fcc31d632ed'),
            'interior-painting-living-view.jpg': ((1320, 954), 'd2c245ac1e954bbb5d2aee16e345eb82bc097677f45d8fb2cef55172b70e87b3'),
            'exterior-painting-two-story.jpg': ((1320, 720), 'fb782eb8dd1081f421a7b923c1bdd332a73b635c52b6057b3809ade1913e808d'),
            'exterior-painting-brick-home.jpg': ((1320, 710), '63453ead7198396d503a80021ef11b732f7cd7f707d3060c54fc7105220a95a6'),
            'exterior-painting-porch-home.jpg': ((1320, 858), '3a1bb576ecf4d1f837569c4bc2ca6c7924b7823a290e1d7ab51e3aff8a7a4fb9'),
            'exterior-painting-illustration.jpg': ((1376, 768), 'cc2f29823787a8899c9463700c7ffe5f59def71d70173d605da1e2d931e319a2'),
        }
        for name, (dimensions, digest) in media.items():
            with self.subTest(name=name):
                data = (PUBLIC / 'gallery' / name).read_bytes()
                actual_size, markers = jpeg_headers(data)
                self.assertEqual(actual_size, dimensions)
                self.assertLess(len(data), 300_000)
                self.assertEqual(hashlib.sha256(data).hexdigest(), digest,
                                 'Visually recheck privacy before updating a photo hash')
                for marker in (0xe1, 0xed, 0xfe):
                    self.assertNotIn(marker, markers, 'No EXIF/XMP, IPTC or JPEG comments')

    def test_photos_are_described_as_the_correct_painting_work(self):
        self.assertEqual(len(PROJECTS), 6)
        self.assertEqual(len(EXTERIOR_PROJECTS), 3)
        all_projects = PROJECTS + EXTERIOR_PROJECTS
        self.assertEqual(len({project['id'] for project in all_projects}), len(all_projects))
        self.assertEqual(len({project['image'] for project in all_projects}), len(all_projects))
        for kind, projects in (('interior', PROJECTS), ('exterior', EXTERIOR_PROJECTS)):
            for project in projects:
                with self.subTest(project=project['id']):
                    self.assertEqual(project['category'], 'Painting')
                    self.assertEqual(project['badge'], 'Project Photo')
                    self.assertTrue(project['fullFrame'])
                    self.assertIn(f'{kind} painting', project['imageAlt'].lower())
                    self.assertNotIn('location', project)
                    self.assertNotRegex(json.dumps(project), r'\b(?:Austin|Hutto|TX|2026|2027)\b|\$\s*\d')
                    self.assertTrue((PUBLIC / project['image'].lstrip('/')).is_file())
        exterior = CONTENT['exterior-painting']['service']
        self.assertEqual(exterior['image'], EXTERIOR_PROJECTS[0]['image'])
        self.assertEqual(exterior['imageAlt'], EXTERIOR_PROJECTS[0]['imageAlt'])
        self.assertNotIn('imageLabel', exterior, 'A real project photo must not be labeled as an illustration')
        gallery = (SRC / 'data/gallery.js').read_text()
        self.assertIn('...paintingProjects', gallery)
        self.assertIn('...exteriorPaintingProjects', gallery)

    def test_services_have_consistent_names_useful_content_and_no_invented_prices(self):
        mock = (SRC / 'mock.js').read_text()
        seo_module = (SRC / 'seo.js').read_text()
        guidance = (SRC / 'data/serviceCity.js').read_text()
        for slug in SLUGS:
            with self.subTest(slug=slug):
                page = CONTENT[slug]
                self.assertRegex(mock, r"slug: '" + slug + r"',\s*title: '" + re.escape(page['title']) + r"'")
                self.assertIn(f"'{slug}': paintingServices['{slug}'].seo", seo_module)
                self.assertIn(f"'{slug}':", guidance)
                self.assertTrue((PUBLIC / page['service']['image'].lstrip('/')).exists())
                self.assertLess(len(page['seo']['metaTitle']), 60)
                self.assertLess(len(page['seo']['metaDesc']), 155)
                self.assertGreaterEqual(len(page['seo']['longContent']), 3)
                self.assertGreaterEqual(len(page['seo']['faqs']), 4)
                text = json.dumps(page)
                self.assertRegex(text.lower(), r'free (?:estimate|estimates)')
                self.assertNotRegex(text, r'\$\s*\d|\b\d+\s*%|\b\d+\s*(?:days?|hours?)\s+to\s+(?:finish|complete)')
                self.assertNotRegex(text.lower(), r'guaranteed|warranty|same.day|same.week')
        self.assertIn('confirm service and availability', CONTENT['areaIntro'])

    def test_recent_main_articles_are_preserved_with_conditional_turnover_timing(self):
        blog = (SRC / 'data/blog.js').read_text()
        for slug in ('winter-lawn-care-austin-texas-dormant-grass',
                     'christmas-light-installation-austin-tx-guide',
                     'holiday-rental-turnover-austin-december-january',
                     'curb-appeal-before-listing-austin-tx'):
            self.assertIn(f"slug: '{slug}'", blog)
        holiday = blog.split("slug: 'holiday-rental-turnover-austin-december-january'", 1)[1].split("slug: 'curb-appeal-before-listing-austin-tx'", 1)[0]
        self.assertIn('/gallery/make-ready-hero.jpg?v=privacy-1', holiday)
        self.assertIn('Timing depends on the property, the agreed work and availability', holiday)
        self.assertNotRegex(holiday, r'(?i)\b48[-\s–]*(?:hour|hr)')

    def test_sitemap_and_frontend_rewrites_cover_both_pages_and_cities(self):
        config = json.loads((FRONTEND / 'vercel.json').read_text())
        self.assertIn('node scripts/prerender-painting.cjs', config['buildCommand'])
        rewrites = {rule['source']: rule['destination'] for rule in config['rewrites']}
        self.assertEqual(config['rewrites'][-1], {'source': '/(.*)', 'destination': '/index.html'})
        locations = [node.text for node in ET.parse(PUBLIC / 'sitemap.xml').findall('.//{*}loc')]
        for slug in SLUGS:
            route = '/services/' + slug
            self.assertEqual(rewrites[route], f'/_prerendered/{slug}.html')
            self.assertEqual(rewrites[route + '/'], f'/_prerendered/{slug}.html')
            self.assertEqual(locations.count(ORIGIN + route), 1)
            for area in areas_with_pages():
                self.assertEqual(locations.count(f"{ORIGIN}{route}/{area['slug']}"), 1)
        self.assertEqual(rewrites['/crm'], '/crm.html')
        self.assertEqual(rewrites['/make-ready-turnovers'], '/_prerendered/make-ready-turnovers.html')

    def test_snapshots_match_shared_content_and_expose_the_correct_project_photos(self):
        with tempfile.TemporaryDirectory() as temp:
            shutil.copyfile(PUBLIC / 'index.html', Path(temp) / 'index.html')
            subprocess.run(['node', str(FRONTEND / 'scripts/prerender-painting.cjs')],
                           env={**os.environ, 'PAINTING_BUILD_DIR': temp}, check=True, capture_output=True, text=True)
            for slug in SLUGS:
                with self.subTest(slug=slug):
                    page = CONTENT[slug]
                    route = f'/services/{slug}'
                    parser = Snapshot()
                    parser.feed((Path(temp) / '_prerendered' / f'{slug}.html').read_text())
                    self.assertEqual(parser.title, page['seo']['metaTitle'])
                    self.assertEqual(parser.canonical, [ORIGIN + route])
                    for key, value in {
                        'description': page['seo']['metaDesc'],
                        'og:title': page['seo']['metaTitle'],
                        'og:url': ORIGIN + route,
                        'og:image': ORIGIN + page['service']['image'],
                        'og:image:alt': page['service']['imageAlt'],
                        'twitter:image': ORIGIN + page['service']['image'],
                    }.items():
                        self.assertEqual(parser.meta[key], [value], key)
                    self.assertIn('/contact?service=' + slug, parser.links)
                    self.assertIn('/gallery', parser.links)
                    service = next(s for s in parser.schemas if s.get('@type') == 'Service')
                    self.assertEqual(service['serviceType'], page['title'])
                    self.assertEqual(service['description'], page['service']['description'])
                    company_email = re.search(r"email: '([^']+)'", (SRC / 'mock.js').read_text()).group(1)
                    self.assertEqual(service['provider']['email'], company_email)
                    faq = next(s for s in parser.schemas if s.get('@type') == 'FAQPage')
                    self.assertEqual([item['name'] for item in faq['mainEntity']], [item['q'] for item in page['seo']['faqs']])
                    self.assertEqual(sum(s.get('@type') == 'BreadcrumbList' for s in parser.schemas), 1)
                    visible = ' '.join(' '.join(parser.text).split())
                    self.assertIn(page['service']['description'], visible)
                    self.assertIn(CONTENT['areaIntro'], visible)
                    for block in page['seo']['longContent']:
                        self.assertIn(block['heading'], visible)
                        self.assertIn(block['body'], visible)
                    srcs = [image['src'] for image in parser.images]
                    own, other = (PROJECTS, EXTERIOR_PROJECTS) if slug == 'interior-painting' else (EXTERIOR_PROJECTS, PROJECTS)
                    for project in own:
                        self.assertIn(project['image'], srcs)
                    self.assertFalse(set(srcs) & {project['image'] for project in other})
                    self.assertNotIn('Illustration, not a project photo', visible)
                    self.assertIn(f"completed {slug.split('-')[0]} painting work", visible.lower())


def areas_with_pages():
    return [area for area in AREAS if area['hasPage']]


if __name__ == '__main__':
    unittest.main()
