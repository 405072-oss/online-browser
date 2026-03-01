// internet-access.js - A simple module to fetch data from URLs and APIs using fetch API in JavaScript.

/**
 * Fetch data from a specified URL using the Fetch API.
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<object>} - A promise that resolves to the fetched data.
 */
async function fetchData(url) {
    try {
        const response = await fetch(url);
        // Check if the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

/**
 * Fetch text content from a specified URL.
 * @param {string} url - The URL to fetch text from.
 * @returns {Promise<string>} - A promise that resolves to the fetched text.
 */
async function fetchText(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        return text;
    } catch (error) {
        console.error('Error fetching text:', error);
        throw error;
    }
}

/**
 * Make a POST request to a specified URL with data.
 * @param {string} url - The URL to post data to.
 * @param {object} data - The data to send in the request body.
 * @returns {Promise<object>} - A promise that resolves to the response data.
 */
async function postData(url, data) {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseData = await response.json();
        return responseData;
    } catch (error) {
        console.error('Error posting data:', error);
        throw error;
    }
}

export { fetchData, fetchText, postData };