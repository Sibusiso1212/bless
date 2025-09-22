document.addEventListener('DOMContentLoaded', () => {
    const affiliateLinks = document.querySelectorAll('.affiliate-link');

    affiliateLinks.forEach(link => {
        link.addEventListener('click', async (event) => {
            event.preventDefault(); // Prevent default link behavior

            const productId = event.target.dataset.productId;
            const productName = event.target.dataset.productName;
            const originalLink = event.target.href; // Get the original link

            console.log(`Product Clicked: ID - ${productId}, Name - ${productName}`);

            // Simulate sending click notification to backend
            try {
                const response = await fetch('/track-click', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ productId, productName }),
                });

                if (response.ok) {
                    console.log('Click notification sent successfully.');
                } else {
                    console.error('Failed to send click notification.');
                }
            } catch (error) {
                console.error('Error sending click notification:', error);
            }

            // Redirect to the actual affiliate link after a short delay or immediately
            // For demonstration, we'll just log and then redirect.
            setTimeout(() => {
                window.open(originalLink, '_blank'); // Open in a new tab
            }, 100); // Small delay for console log to appear
        });
    });

    // This is a placeholder for a "purchase" event.
    // In a real scenario, this would be triggered by a callback from the affiliate network
    // or a confirmation page after a successful purchase.
    // For now, we'll just log a message.
    function simulatePurchase(productId, productName) {
        console.log(`Product Purchased (Simulated): ID - ${productId}, Name - ${productName}`);
        // In a real application, you would send this to your backend for notification
        fetch('/track-purchase', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId, productName }),
        })
        .then(response => {
            if (response.ok) {
                console.log('Purchase notification sent successfully.');
            } else {
                console.error('Failed to send purchase notification.');
            }
        })
        .catch(error => {
            console.error('Error sending purchase notification:', error);
        });
    }

    // Example of how you might trigger a simulated purchase (e.g., from a button click)
    // For now, it's just a function, not actively called.
    // document.getElementById('buyButton').addEventListener('click', () => simulatePurchase('123', 'Example Product'));
});
