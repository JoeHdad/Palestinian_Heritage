from django.core.management.base import BaseCommand
from heritage.models import City, Culture, OliveGrove, AboutUs

class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database with sample data...')

        # Clear existing data
        City.objects.all().delete()
        Culture.objects.all().delete()
        OliveGrove.objects.all().delete()
        AboutUs.objects.all().delete()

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

        self.stdout.write(self.style.SUCCESS('Successfully seeded database with sample data'))