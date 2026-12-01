async function downloadImage() {
    let objectUrl;

    try {
        const status = document.getElementById("status");

        status.textContent = "Getting presigned URL...";

        const backendResponse = await fetch(
            "http://localhost:8080/presigned-url"
        );

        if (!backendResponse.ok) {
            throw new Error("Backend request failed");
        }

        const { url } = await backendResponse.json();

        status.textContent = "Fetching from S3...";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`S3 error: ${response.status}`);
        }

        const blob = await response.blob();

        objectUrl = URL.createObjectURL(blob);

        await chrome.downloads.download({
            url: objectUrl,
            filename: "image1.png",
            saveAs: true
        });

        status.textContent = "Download started!";

    } catch (error) {
        console.error(error);
        document.getElementById("status").textContent =
            error.message;

    } finally {
        if (objectUrl) {
            setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
        }
    }
}

document.getElementById("downloadBtn")
    .addEventListener("click", downloadImage);