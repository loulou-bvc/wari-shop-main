<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Bienvenue !</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f8fafc; padding: 40px;">
<table style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
    <tr>
        <td style="text-align: center;">
            <h1 style="color: #1f2937;">Bienvenue chez <span style="color: #3b82f6;">Wari Shop</span> ! 🎉</h1>
            <p style="font-size: 16px; color: #4b5563; margin-top: 20px;">
                Merci de vous être inscrit à notre newsletter.<br>
                Préparez-vous à recevoir nos dernières nouveautés, des offres exclusives, des conseils déco et bien plus encore !
            </p>
            <a href="{{ url('/') }}" style="display: inline-block; margin-top: 30px; background-color: #3b82f6; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">
                Découvrir la boutique
            </a>
            <p style="font-size: 14px; color: #9ca3af; margin-top: 40px;">
                © {{ date('Y') }} Wari Shop. Tous droits réservés.
            </p>
        </td>
    </tr>
</table>
</body>
</html>
