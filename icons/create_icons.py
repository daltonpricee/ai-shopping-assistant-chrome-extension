from PIL import Image, ImageDraw
import os

def create_icon(size):
    # Create image with gradient background
    img = Image.new('RGB', (size, size))
    draw = ImageDraw.Draw(img)
    
    # Fill with gradient-like purple
    for y in range(size):
        r = int(102 + (118 - 102) * y / size)
        g = int(126 + (75 - 126) * y / size)
        b = int(234 + (162 - 234) * y / size)
        draw.line([(0, y), (size, y)], fill=(r, g, b))
    
    # Draw white circle in center
    margin = size // 4
    draw.ellipse([margin, margin, size-margin, size-margin], fill='white')
    
    # Draw smaller purple circle for robot head
    inner_margin = size // 3
    draw.ellipse([inner_margin, inner_margin, size-inner_margin, size-inner_margin], 
                 fill='#667eea')
    
    return img

# Create icons in different sizes
for size in [16, 48, 128]:
    icon = create_icon(size)
    icon.save(f'icon{size}.png')
    print(f'Created icon{size}.png')
