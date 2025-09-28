from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from django.contrib.contenttypes.models import ContentType
from heritage.models import City, Culture, OliveGrove, AboutUs, Blog, Page, ContentBlock

class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database with sample data...')

        # Clear existing data
        City.objects.all().delete()
        Culture.objects.all().delete()
        OliveGrove.objects.all().delete()
        AboutUs.objects.all().delete()
        Blog.objects.all().delete()
        Page.objects.all().delete()
        ContentBlock.objects.all().delete()

        # Sample cities data
        cities_data = [
            {
                'name': 'Jerusalem',
                'population': 919438,
                'latitude': 31.7683,
                'longitude': 35.2137,
                'history': 'Jerusalem is a city in the Middle East, located on a plateau in the Judaean Mountains between the Mediterranean and the Dead Sea. It is one of the oldest cities in the world.',
                'culture': 'Jerusalem is a holy city for Judaism, Christianity, and Islam. It features diverse cultural heritage with ancient sites, religious monuments, and a rich culinary tradition.'
            },
            {
                'name': 'Gaza City',
                'population': 590481,
                'latitude': 31.5017,
                'longitude': 34.4668,
                'history': 'Gaza City is located in the Gaza Strip on the eastern coast of the Mediterranean Sea. It has been inhabited since ancient times and was an important trading center.',
                'culture': 'Gaza is known for its resilience and cultural heritage. The city has a vibrant arts scene, traditional crafts, and a strong emphasis on education and community.'
            },
            {
                'name': 'Hebron',
                'population': 215452,
                'latitude': 31.5326,
                'longitude': 35.0998,
                'history': 'Hebron is one of the oldest continuously inhabited cities in the world, with evidence of settlement dating back to the Bronze Age.',
                'culture': 'Hebron is famous for its traditional glassblowing industry and ancient souks. The city is also known for its grapes and wine production.'
            },
            {
                'name': 'Nablus',
                'population': 156906,
                'latitude': 32.2211,
                'longitude': 35.2544,
                'history': 'Nablus is located in the northern West Bank and has been an important center for trade and commerce throughout history.',
                'culture': 'Nablus is renowned for its traditional soap-making industry (saboun nabulsi) and kanafeh dessert. The city has a rich architectural heritage with Ottoman-era buildings.'
            },
            {
                'name': 'Bethlehem',
                'population': 28900,
                'latitude': 31.7058,
                'longitude': 35.2024,
                'history': 'Bethlehem is traditionally believed to be the birthplace of Jesus Christ and has been a place of pilgrimage for centuries.',
                'culture': 'Bethlehem is famous for its olive wood carvings, mother-of-pearl work, and traditional Palestinian embroidery. The city hosts numerous cultural festivals and events.'
            }
        ]

        # Create cities
        for city_data in cities_data:
            City.objects.create(**city_data)
            self.stdout.write(f'Created city: {city_data["name"]}')

        # Sample cultures data
        cultures_data = [
            {
                'name': 'Palestinian Embroidery',
                'description': 'Traditional Palestinian cross-stitch embroidery featuring geometric patterns and symbolic motifs.',
                'aspects': ['traditional crafts', 'women\'s work', 'cultural identity', 'symbolism']
            },
            {
                'name': 'Olive Oil Production',
                'description': 'The art of producing olive oil, a cornerstone of Palestinian agriculture and cuisine.',
                'aspects': ['agriculture', 'traditional food', 'economic importance', 'cultural symbol']
            },
            {
                'name': 'Arabic Calligraphy',
                'description': 'The artistic practice of handwriting Arabic script with aesthetic beauty.',
                'aspects': ['artistic expression', 'religious significance', 'education', 'decorative arts']
            }
        ]

        # Create cultures
        for culture_data in cultures_data:
            Culture.objects.create(**culture_data)
            self.stdout.write(f'Created culture: {culture_data["name"]}')

        # Sample olive groves data
        olive_data = {
            'title': 'The Sacred Olive Tree',
            'description': 'Olive trees are deeply rooted in Palestinian culture and identity, symbolizing peace, resilience, and connection to the land.',
            'significance': 'Olive trees represent the deep connection Palestinians have to their land. Many families have olive groves that have been passed down through generations, and the olive harvest is a major cultural and economic event.'
        }

        OliveGrove.objects.create(**olive_data)
        self.stdout.write('Created olive grove information')

        # Sample about us data
        about_data = {
            'team_info': [
                {'name': 'Ahmed', 'role': 'Developer', 'bio': 'Passionate about preserving Palestinian heritage through technology.'},
                {'name': 'Layla', 'role': 'Designer', 'bio': 'Focused on creating beautiful, culturally sensitive designs.'},
                {'name': 'Omar', 'role': 'Content Creator', 'bio': 'Dedicated to sharing Palestinian stories and culture.'}
            ],
            'mission': 'To preserve and share Palestinian cultural heritage through digital means, making it accessible to people worldwide.',
            'goals': 'Create an interactive platform that educates, inspires, and connects people with Palestinian culture, history, and traditions.'
        }

        AboutUs.objects.create(**about_data)
        self.stdout.write('Created about us information')

        # Create a sample user for blogs
        user, created = User.objects.get_or_create(
            username='admin',
            defaults={'email': 'admin@example.com', 'is_staff': True, 'is_superuser': True}
        )
        if created:
            user.set_password('password')
            user.save()
            self.stdout.write('Created admin user')

        # Get content types
        city_ct = ContentType.objects.get_for_model(City)
        culture_ct = ContentType.objects.get_for_model(Culture)
        olive_ct = ContentType.objects.get_for_model(OliveGrove)

        # Sample blogs data
        blogs_data = [
            {
                'title': 'The Ancient Walls of Jerusalem',
                'content': '<p>Jerusalem\'s ancient walls have stood for centuries, witnessing the ebb and flow of history. These fortifications tell stories of conquests, sieges, and the enduring spirit of the city.</p><p>The walls were rebuilt by Sultan Suleiman the Magnificent in the 16th century and continue to define the Old City\'s boundaries today.</p>',
                'category': 'city',
                'excerpt': 'Exploring the historical significance and architectural marvel of Jerusalem\'s ancient city walls.',
                'content_type': city_ct,
                'object_id': 1,  # Jerusalem
                'is_published': True,
            },
            {
                'title': 'Palestinian Embroidery: Threads of Identity',
                'content': '<p>Palestinian embroidery, known as "tatreez," is more than just decorative needlework. Each stitch carries cultural significance and tells stories of heritage and resilience.</p><p>The intricate patterns often symbolize elements of Palestinian life, from olive trees to traditional motifs that have been passed down through generations.</p>',
                'category': 'culture',
                'excerpt': 'Discover the rich symbolism and cultural importance of traditional Palestinian embroidery.',
                'content_type': culture_ct,
                'object_id': 1,  # Palestinian Embroidery
                'is_published': True,
            },
            {
                'title': 'The Sacred Olive: Symbol of Palestinian Heritage',
                'content': '<p>The olive tree holds profound significance in Palestinian culture, representing peace, resilience, and deep roots in the land. Many Palestinian families have tended olive groves for generations.</p><p>The olive harvest season brings communities together in a celebration of tradition, hard work, and the bounty of the earth.</p>',
                'category': 'olive_grove',
                'excerpt': 'Understanding the cultural and historical importance of olive trees in Palestinian identity.',
                'content_type': olive_ct,
                'object_id': 1,  # The Sacred Olive Tree
                'is_published': True,
            },
            {
                'title': 'Gaza\'s Coastal Heritage',
                'content': '<p>Gaza City, located on the Mediterranean coast, has a rich maritime history that spans thousands of years. Ancient ports facilitated trade and cultural exchange across the region.</p><p>Today, Gaza\'s coastal heritage continues to shape the city\'s identity and its people\'s connection to the sea.</p>',
                'category': 'city',
                'excerpt': 'Exploring Gaza\'s historical relationship with the Mediterranean Sea and maritime traditions.',
                'content_type': city_ct,
                'object_id': 2,  # Gaza City
                'is_published': True,
            },
            {
                'title': 'The Art of Olive Oil Production',
                'content': '<p>Olive oil production is both an art and a science in Palestinian culture. The process of pressing olives has remained largely unchanged for millennia, preserving traditional methods alongside modern techniques.</p><p>The quality and flavor of Palestinian olive oil is renowned worldwide, reflecting the care and expertise of local producers.</p>',
                'category': 'culture',
                'excerpt': 'A deep dive into the traditional methods and cultural significance of olive oil production in Palestine.',
                'content_type': culture_ct,
                'object_id': 2,  # Olive Oil Production
                'is_published': True,
            },
            {
                'title': 'Hebron\'s Ancient Glassblowing Tradition',
                'content': '<p>Hebron is famous for its centuries-old glassblowing industry, producing intricate glassware that showcases the skill of local artisans. This tradition dates back to the Roman period.</p><p>The glassblowers of Hebron create everything from delicate perfume bottles to ornate lamps, each piece telling a story of craftsmanship and heritage.</p>',
                'category': 'city',
                'excerpt': 'Discovering Hebron\'s renowned glassblowing heritage and the artisans who keep this tradition alive.',
                'content_type': city_ct,
                'object_id': 3,  # Hebron
                'is_published': True,
            },
            {
                'title': 'Arabic Calligraphy: The Art of Beautiful Writing',
                'content': '<p>Arabic calligraphy is both an art form and a spiritual practice in Palestinian culture. The flowing script of the Arabic language creates visual poetry that adorns mosques, homes, and public spaces.</p><p>Master calligraphers spend years perfecting their craft, creating pieces that are both beautiful and meaningful.</p>',
                'category': 'culture',
                'excerpt': 'Exploring the artistic and spiritual dimensions of Arabic calligraphy in Palestinian culture.',
                'content_type': culture_ct,
                'object_id': 3,  # Arabic Calligraphy
                'is_published': True,
            },
            {
                'title': 'Nablus: The City of Soap and Sweets',
                'content': '<p>Nablus is renowned for its traditional soap-making industry and the delicious kanafeh dessert. These culinary traditions reflect the city\'s rich history and cultural heritage.</p><p>The soap factories and sweet shops of Nablus continue to thrive, preserving ancient recipes and techniques passed down through generations.</p>',
                'category': 'city',
                'excerpt': 'A culinary journey through Nablus\' famous soap and sweet-making traditions.',
                'content_type': city_ct,
                'object_id': 4,  # Nablus
                'is_published': True,
            },
            {
                'title': 'Bethlehem\'s Olive Wood Carvings',
                'content': '<p>Bethlehem is world-famous for its olive wood carvings, created by skilled artisans who transform local wood into beautiful religious icons, jewelry, and decorative items.</p><p>This tradition dates back centuries and continues to be an important part of Bethlehem\'s cultural and economic heritage.</p>',
                'category': 'city',
                'excerpt': 'The story of Bethlehem\'s olive wood carving tradition and its significance in Palestinian craftsmanship.',
                'content_type': city_ct,
                'object_id': 5,  # Bethlehem
                'is_published': True,
            },
            {
                'title': 'Preserving Palestinian Olive Groves',
                'content': '<p>Olive groves are not just agricultural assets in Palestine; they are living symbols of heritage and identity. Efforts to preserve these ancient trees connect past and future generations.</p><p>Environmental and cultural preservation work ensures that Palestinian olive groves continue to thrive for centuries to come.</p>',
                'category': 'olive_grove',
                'excerpt': 'The importance of preserving Palestinian olive groves for cultural and environmental sustainability.',
                'content_type': olive_ct,
                'object_id': 1,  # The Sacred Olive Tree
                'is_published': True,
            },
        ]

        # Create blogs
        for blog_data in blogs_data:
            Blog.objects.create(author=user, **blog_data)
            self.stdout.write(f'Created blog: {blog_data["title"]}')

        # Create pages
        pages_data = [
            {'name': 'home'},
            {'name': 'about'},
            {'name': 'gaza'},
            {'name': 'culture'},
            {'name': 'olives'},
        ]

        pages = {}
        for page_data in pages_data:
            page = Page.objects.create(**page_data)
            pages[page.name] = page
            self.stdout.write(f'Created page: {page.name}')

        # Create content blocks for home page
        home_content = [
            {
                'page': pages['home'],
                'block_type': 'hero',
                'title': 'أهلاً بك في تراث فلسطين',
                'content': {'description': 'اكتشف الثقافة الغنية والتاريخ والتقاليد الفلسطينية'},
                'order': 1,
                'is_published': True,
            },
            {
                'page': pages['home'],
                'block_type': 'section',
                'title': 'مدن فلسطين',
                'content': {
                    'description': 'استكشف المدن التاريخية والثقافية في فلسطين',
                    'image': 'https://picsum.photos/600/400?random=13'
                },
                'order': 2,
                'is_published': True,
            },
            {
                'page': pages['home'],
                'block_type': 'section',
                'title': 'الثقافة الفلسطينية',
                'content': {
                    'description': 'تعرف على التقاليد والفنون الفلسطينية',
                    'image': 'https://picsum.photos/600/400?random=14'
                },
                'order': 3,
                'is_published': True,
            },
            {
                'page': pages['home'],
                'block_type': 'section',
                'title': 'بساتين الزيتون',
                'content': {
                    'description': 'رمز السلام والصمود في فلسطين',
                    'image': 'https://picsum.photos/600/400?random=15'
                },
                'order': 4,
                'is_published': True,
            },
        ]

        for content_data in home_content:
            ContentBlock.objects.create(**content_data)
            self.stdout.write('Created home content block')

        # Create content blocks for about page
        about_content = [
            {
                'page': pages['about'],
                'block_type': 'section',
                'title': 'Our Mission',
                'content': {'description': 'To preserve and share Palestinian cultural heritage through digital means, making it accessible to people worldwide.'},
                'order': 1,
                'is_published': True,
            },
            {
                'page': pages['about'],
                'block_type': 'section',
                'title': 'Our Vision',
                'content': {'description': 'Create an interactive platform that educates, inspires, and connects people with Palestinian culture, history, and traditions.'},
                'order': 2,
                'is_published': True,
            },
            {
                'page': pages['about'],
                'block_type': 'section',
                'title': 'Our Team',
                'content': {'team': [
                    {'name': 'Ahmed', 'role': 'Developer', 'bio': 'Passionate about preserving Palestinian heritage through technology.'},
                    {'name': 'Layla', 'role': 'Designer', 'bio': 'Focused on creating beautiful, culturally sensitive designs.'},
                    {'name': 'Omar', 'role': 'Content Creator', 'bio': 'Dedicated to sharing Palestinian stories and culture.'}
                ]},
                'order': 3,
                'is_published': True,
            },
            {
                'page': pages['about'],
                'block_type': 'section',
                'title': 'Timeline',
                'content': {'events': [
                    {'year': '2020', 'event': 'Project inception'},
                    {'year': '2021', 'event': 'Initial development'},
                    {'year': '2022', 'event': 'Beta launch'},
                    {'year': '2023', 'event': 'Full platform release'},
                    {'year': '2024', 'event': 'Phase 4 completion'}
                ]},
                'order': 4,
                'is_published': True,
            },
        ]

        for content_data in about_content:
            ContentBlock.objects.create(**content_data)
            self.stdout.write(f'Created content block: {content_data["title"]}')

        # Create content blocks for gaza page
        gaza_content = [
            {
                'page': pages['gaza'],
                'block_type': 'section',
                'title': 'Historical Gallery',
                'content': {'images': [
                    {'url': 'https://picsum.photos/800/600?random=1', 'caption': 'Ancient Gaza Port ruins showing historical maritime heritage'},
                    {'url': 'https://picsum.photos/800/600?random=2', 'caption': 'Traditional Gaza souk with local merchants and historic architecture'},
                    {'url': 'https://picsum.photos/800/600?random=3', 'caption': 'Historic Ottoman-era buildings in Gaza Old City'}
                ]},
                'order': 1,
                'is_published': True,
            },
            {
                'page': pages['gaza'],
                'block_type': 'section',
                'title': 'Cultural Highlights',
                'content': {'highlights': [
                    {'title': 'Coastal Heritage', 'description': 'Gaza\'s rich maritime history spans thousands of years.'},
                    {'title': 'Artistic Resilience', 'description': 'Despite challenges, Gaza maintains a vibrant arts scene.'},
                    {'title': 'Educational Excellence', 'description': 'Gaza is known for its strong emphasis on education.'}
                ]},
                'order': 2,
                'is_published': True,
            },
        ]

        for content_data in gaza_content:
            ContentBlock.objects.create(**content_data)
            self.stdout.write(f'Created content block: {content_data["title"]}')

        # Create content blocks for culture page
        culture_content = [
            {
                'page': pages['culture'],
                'block_type': 'section',
                'title': 'Tradition Cards',
                'content': {'traditions': [
                    {'name': 'Palestinian Embroidery', 'description': 'Traditional cross-stitch embroidery with geometric patterns.', 'image': 'https://picsum.photos/400/300?random=4'},
                    {'name': 'Olive Oil Production', 'description': 'Ancient methods of producing olive oil passed down through generations.', 'image': 'https://picsum.photos/400/300?random=5'},
                    {'name': 'Arabic Calligraphy', 'description': 'The art of beautiful Arabic script and spiritual practice.', 'image': 'https://picsum.photos/400/300?random=6'}
                ]},
                'order': 1,
                'is_published': True,
            },
            {
                'page': pages['culture'],
                'block_type': 'section',
                'title': 'Media Gallery',
                'content': {'media': [
                    {'type': 'image', 'url': 'https://picsum.photos/600/400?random=7', 'caption': 'Traditional Palestinian dabke dance celebrating cultural heritage'},
                    {'type': 'image', 'url': 'https://picsum.photos/600/400?random=8', 'caption': 'Palestinian artisan crafting traditional olive wood carvings'},
                    {'type': 'image', 'url': 'https://picsum.photos/600/400?random=9', 'caption': 'Vibrant Palestinian cultural festival showcasing traditional music and dance'}
                ]},
                'order': 2,
                'is_published': True,
            },
        ]

        for content_data in culture_content:
            ContentBlock.objects.create(**content_data)
            self.stdout.write(f'Created content block: {content_data["title"]}')

        # Create content blocks for olives page
        olives_content = [
            {
                'page': pages['olives'],
                'block_type': 'section',
                'title': 'Economic Impact',
                'content': {'stats': [
                    {'label': 'Olive Oil Production', 'value': '25,000 tons/year', 'description': 'Annual olive oil production in Palestine'},
                    {'label': 'Export Value', 'value': '$50M', 'description': 'Annual export value of Palestinian olive oil'},
                    {'label': 'Jobs Created', 'value': '100,000+', 'description': 'People employed in olive industry'}
                ]},
                'order': 1,
                'is_published': True,
            },
            {
                'page': pages['olives'],
                'block_type': 'section',
                'title': 'Symbolic Imagery',
                'content': {'images': [
                    {'url': 'https://picsum.photos/600/400?random=10', 'caption': 'The olive tree as a powerful symbol of Palestinian resilience and peace'},
                    {'url': 'https://picsum.photos/600/400?random=11', 'caption': 'Ancient olive groves in Palestine, many over 2,000 years old'},
                    {'url': 'https://picsum.photos/600/400?random=12', 'caption': 'Olive harvest season uniting Palestinian families in traditional gathering'}
                ]},
                'order': 2,
                'is_published': True,
            },
        ]

        for content_data in olives_content:
            ContentBlock.objects.create(**content_data)
            self.stdout.write(f'Created content block: {content_data["title"]}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded database with sample data'))