# Kidkie Admin Menu Pop

A WordPress plugin built for developers to control the visibility of the WordPress Admin Bar and Edit links when logged in. Perfect for frontend development and design work where the admin bar can interfere with the layout.

## Features

- **Toggle Admin Bar Visibility**: Hide/show the WordPress admin bar with a simple click
- **Session Persistence**: Remembers your preference during the browser session
- **Developer-Friendly**: Minimal interference with your site's functionality
- **Lightweight**: Small footprint with only essential CSS and JavaScript
- **Accessible**: Includes screen reader support for accessibility

## Installation

### Manual Installation

1. Download the plugin files
2. Upload the `kidkie-am-pop` folder to your `/wp-content/plugins/` directory
3. Activate the plugin through the 'Plugins' menu in WordPress
4. The toggle button will automatically appear when you're logged in

### Via Git

```bash
cd wp-content/plugins/
git clone https://github.com/Kidkie/Kidkie-Admin-Menu-Pop.git kidkie-am-pop
```

## How It Works

When activated, the plugin:

1. **Adds a toggle button** to the WordPress admin bar
2. **Tracks visibility state** using browser sessionStorage
3. **Applies CSS classes** to show/hide the admin bar
4. **Only loads for logged-in users** to maintain performance

## Usage

1. **Install and activate** the plugin
2. **Visit your site frontend** while logged in
3. **Look for the toggle button** at the bottom-left of the admin bar
4. **Click the button** to hide/show the admin bar
5. **Your preference persists** throughout your browser session

### Visual Indicators

- **White arrow pointing down**: Admin bar is visible
- **White arrow pointing up**: Admin bar is hidden
- **Reduced opacity**: When admin bar is hidden, the toggle button becomes semi-transparent

## Technical Details

### Files Structure

```
kidkie-am-pop/
├── kidkie-am-pop.php    # Main plugin file
├── assets/
│   ├── kidkie-am-pop.js # JavaScript functionality
│   └── kidkie-am-pop.css # Styling
└── README.md            # This file
```

### Browser Compatibility

- Supports all modern browsers with sessionStorage
- Graceful fallback for browsers without sessionStorage support
- No jQuery dependency - uses vanilla JavaScript

### CSS Classes

The plugin adds the following CSS classes:

- `kidkie-ampop`: Added to the `html` element when plugin is active
- `ampop-active`: Added to `#wpadminbar` when admin bar is hidden
- `kidkie-ampop-trigger`: The toggle button container

## Development

### Requirements

- WordPress 4.0+
- PHP 5.6+
- Modern browser with JavaScript enabled

### Customization

You can customize the appearance by overriding the CSS classes in your theme:

```css
/* Customize the toggle button */
html.kidkie-ampop #wpadminbar .kidkie-ampop-trigger {
  background-color: your-color;
  width: your-width;
}

/* Customize the hidden state */
html.kidkie-ampop #wpadminbar.ampop-active {
  background-color: your-color;
}
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "Add amazing feature"`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Changelog

### Version 2.0

- Current stable version
- Improved session handling
- Enhanced accessibility features

### Version 1.1

- Added sessionStorage persistence
- Improved toggle functionality

## License

Released under the MIT License. See the plugin header for full license information.

## Author

**Martin Ekelund**

- GitHub: [@Kidkie](https://github.com/Kidkie/)
- Plugin URI: [Kidkie Admin Menu Pop](https://github.com/Kidkie/Kidkie-Admin-Menu-Pop)

## Support

For support, feature requests, or bug reports, please visit the [GitHub repository](https://github.com/Kidkie/Kidkie-Admin-Menu-Pop) and open an issue.

---

_Built with ❤️ for WordPress developers who need clean frontend views._
