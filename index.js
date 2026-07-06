<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Get Your File</title>
    <!-- Monetag SDK -->
    <script src='//libtl.com/sdk.js' data-zone='11248366' data-sdk='show_11248366'></script>
</head>
<body style="text-align: center; font-family: sans-serif; padding-top: 50px;">

    <h1>फाइल प्राप्त करने के लिए विज्ञापन देखें</h1>
    <p>ऐड पूरा देखने के बाद ही बटन दिखाई देगा...</p>
    
    <!-- बटन जो शुरू में छिपा रहेगा -->
    <button id="unlock-btn" style="display:none; padding: 15px 30px; font-size: 18px; background-color: #0088cc; color: white; border: none; border-radius: 5px; cursor: pointer;" onclick="goBack()">
        Get File Now
    </button>

    <script>
        const urlParams = new URLSearchParams(window.location.search);
        const fileId = urlParams.get('file_id');

        // ऐड लोड करने का फंक्शन
        function loadAd() {
            show_11248366().then(() => {
                // ऐड देखने के बाद का काम: बटन दिखाना
                document.getElementById('unlock-btn').style.display = 'inline-block';
            }).catch((e) => {
                // अगर ऐड में कोई दिक्कत हो, तो भी फाइल दे दो (यूजर का एक्सपीरियंस खराब न हो)
                document.getElementById('unlock-btn').style.display = 'inline-block';
            });
        }

        // पेज लोड होते ही ऐड शुरू करें
        window.onload = loadAd;

        function goBack() {
            if (fileId) {
                window.location.href = "https://t.me/YOUR_BOT_USERNAME?start=" + fileId;
            } else {
                alert("Error: File ID not found!");
            }
        }
    </script>
</body>
</html>
