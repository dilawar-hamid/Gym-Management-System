GYM MANAGEMENT LOGIN VISUAL FIX — V2

This patch fixes two issues found in the previous patch:
1. The previous bundled gym-login-bg.png was truncated; its lower portion was black.
   This ZIP contains a complete, validated WebP background with the dumbbell rack visible.
2. The login panel had excessive left padding (22vw), pushing the form too far right.
   The form is now moved left and centered within the safe white area beside the diagonal.

Also included:
- Reduced dark overlays so gym equipment remains visible behind the hero text.
- Background crop shifted right so the dumbbell rack appears in the visible hero region.
- Horizontal overflow protection while preserving normal vertical scrolling.
- Existing diagonal lime separator retained and aligned with the white panel.
- Existing mobile centered login-card rules retained.

HOW TO APPLY:
1. Extract this ZIP directly into:
   C:\Users\Lenovo\Desktop\SaaS\gym
2. Allow the existing LoginPage.css to be replaced.
3. The new image is saved as src/assets/gym-login-bg.webp.
4. Keep LoginPage.jsx unchanged.
5. Save files and hard-refresh the browser with Ctrl+Shift+R.

Contents:
- src/pages/auth/LoginPage.css
- src/assets/gym-login-bg.webp
