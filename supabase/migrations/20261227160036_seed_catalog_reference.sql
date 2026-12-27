-- Insert product categories
INSERT INTO public.categories (name, slug)
VALUES
    ('Fruits', 'fruits'),
    ('Vegetables', 'vegetables'),
    ('Grains', 'grains'),
    ('Other Crops', 'other-crops');

-- Insert the 13 approved crop types
INSERT INTO public.crop_types (category_id, name, slug)
SELECT c.id, crop.name, crop.slug
FROM (
    VALUES
        ('fruits', 'Pineapple', 'pineapple'),
        ('fruits', 'Banana', 'banana'),
        ('fruits', 'Mango', 'mango'),
        ('fruits', 'Lanzones', 'lanzones'),
        ('fruits', 'Rambutan', 'rambutan'),
        ('vegetables', 'Eggplant', 'eggplant'),
        ('vegetables', 'Tomato', 'tomato'),
        ('vegetables', 'Squash', 'squash'),
        ('grains', 'Rice (Palay)', 'rice-palay'),
        ('grains', 'Corn', 'corn'),
        ('other-crops', 'Coconut', 'coconut'),
        ('other-crops', 'Sugarcane', 'sugarcane'),
        ('other-crops', 'Coffee', 'coffee')
) AS crop(category_slug, name, slug)
JOIN public.categories c
    ON c.slug = crop.category_slug;