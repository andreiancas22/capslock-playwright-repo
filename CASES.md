# Test Cases Documentation

## Test Data

- **URL**: https://test-qa.capslock.global/
- **Name**: Ancas Andrei
- **Email**: ancas.andrei22@gmail.com
- **Zip Codes**: 
  - 11111 (N/A)
  - 68901 (VALID)
- **Phone Number**: (786) 753-6425

**Additional info:**
Cross-browser testing will be done inside the playwright project due to the configuration file.

---

## Test Cases

### Test 1: Validate the form through service not available flow

**Test Steps:**
1. Submit the {N/A} Zip Code in the primary form.
2. Verify the "Service Unavailable" message is displayed.
3. Submit the {email} in the subsequent field.

**Expected Behaviour:**
- "Thank you for your interest..." message is visible
- Validate the request payload contains the form data
- API request returns 200 OK

---

### Test 2: Validate the form through service available flow

**Test Steps:**
1. Submit the {VALID} Zip Code
2. Select all 4 interest options → Select "Rental Property" → Provide {name}/{email} at the next step.
3. Enter {phoneNumber} and submit final step.

**Expected Behaviour:**
- Successful redirection to the "Thank You" landing page.
- API request gives status 200.
- API request contains all the form data in the payload.

---

### Test 3: All assets are loaded correctly and no API requests are failing

**Test Steps:**
1. Load the LP with the Network requests visible.
2. Execute a form submission.
3. Click show more.
4. Open 1 image to trigger the slideshow from the reviews section.
5. Collect all the requests in the page.

**Expected Behaviour:**
- All network status codes are in range 200-399.

---

### Test 4: Validate the Mobile / Desktop responsive view loads correctly

**Test Steps:**
1. Change the viewport to 375 x 667 (Iphone SE) and 1920 x 1080 (Desktop).
2. Take screenshots on both viewport's.

**Expected Behaviour:**
- Estimate Your Cost button is visible in the bottom of the page. (for mobile view)
- For both viewports do Regression Visual Testing.

---

### Test 5: Validate all buttons are working on the page

**Test Steps:**
1. Change the viewport to 375 x 667 (Iphone SE) and click the button "Estimate Your Cost".
2. Switch to Desktop viewport and click Show more.
3. Right arrow on the Image Carousel.

**Expected Behaviour:**
- Estimate Your Cost button shows the Form.
- Show more button will load more reviews. (checking for 6 of them if this is the max number)

---

### Test 6: Check that the LP is free of performance issues Desktop and Mobile

**Test Steps:**
1. After navigation, execute a Lighthouse audit.

**Expected Behaviour:**
- Performance > 80
- SEO > 90
- Best Practices > 90
- Accessibility > 90

---

### Test 7: Check that all the video elements are auto-playing and muted after page load

**Test Steps:**
1. Load the LP

**Expected Behaviour:**
- Check that video elements have the property autoplay: true
- Check that video elements have the property muted: true

---

### Test 8: In the reviews section check that all images are loaded correctly and can be opened in Slideshow mode

**Test Steps:**
1. Click View more in the review section.
2. Locate all the image elements and open them.

**Expected Behaviour:**
- Slideshow modal should be visible
- Images should load correctly

---

### Test 9: Validate that all the buttons/functionalities in the Slideshow Modal are working properly

**Test Steps:**
1. Open the review image that contains more than 1 image in the Review section
2. Zoom functionality (2x zoom in and out)
3. Click slideshow navigation buttons are working (Right -> Left)
4. Click the Full screen button
5. Zoom in and click zoom reset button
6. Click X button to close the modal

**Expected Behaviour:**
- Zoom - image should get back to the original zoom
- Image should be back at the initial one after navigation
- Full screen mode should be visible
- X button - Slideshow is closed

---

### Test 10: Localization functionality should show the current location and service availability / not available

**Test Steps:**
1. Emulate a valid service geographic location (e.g., Latitude: 34.0522, Longitude: 118.2437 for Los Angeles).
2. Emulate an invalid service geographic location (e.g., Latitude: 47.0465, Longitude: 21.9189 for Oradea Romania).
3. Load the LP

**Expected Behaviour:**
- The page displays the correct city name (Los Angeles) and service available status.
- The page displays the correct city name (Oradea) and service available status.

---

### Test 11: Verify marketing parameters are kept in url

**Test Steps:**
1. Navigate to https://test-qa.capslock.global/?utm_source=playwright&utm_medium=automation

**Expected Behaviour:**
- Check that the parameters are still in the URL ?utm_source=playwright&utm_medium=automation

---

### Test 12: Verify that \\ in URL redirects to homepage

**Test Steps:**
1. Navigate to {url}{\}

**Expected Behaviour:**
- Check that the url redirects to {url} without the backslash.

---

### Test 13: Verify that an invalid URL redirects to a 404 page not found

**Test Steps:**
1. Navigate to {url}{someurl}

**Expected Behaviour:**
- Check that the url navigates to {url}{not-found}
- Verify that content on the page shows a message containing "You navigated to an invalid URL…"
- Verify the Go back button redirects the user to homepage
- Verify that the not found page returns an 200 status code
- Verify that console has no errors

---

### Test 14: Validate secure data transmission

**Test Steps:**
1. Submit the {valid} zipCode.
2. Complete the funnel by providing {name}, {email}, and {phoneNumber}.

**Expected Behaviour:**
- The API request is sent over HTTPS.
- Form data is transmitted in the request Body.

---

### Test 15: Validate form state persistence during browser navigation

**Test Steps:**
1. Enter {VALID} Zip Code and proceed to the "Interests" step.
2. Select 2 options (e.g., "Safety" and "Therapy").
3. Click the Browser Back button to return to the Zip Code step
4. Click the Browser Forward button to return to the "Interests" step.

**Expected Behaviour:**
- The "Interests" step is still visible
- The previously selected options ("Safety" and "Therapy") remain checked

---

## Priority Test Scenarios

The top 5 most important scenarios are: **1&2, 4, 14, 3, 6**.

### Brief Explanation:

**1&2 - Form validation**: If this fails and users are not able to submit the 2 flows, the company might face ROI issues and no further contact info saved from clients.

**4 - Responsiveness**: Especially for Mobile it is important that everything works as expected and the UI is user friendly so the user do not bounce back. As of my knowledge the traffic on mobile is 60-70%+ nowadays.

**14 - Secured data transmission**: If the form data is not sent securely the company could face legal risks and users might have trust issues.

**3 - Assets validation and API responses**: A page with broken assets looks odd for a user and might bounce. If any API responses do not work users might face features that do not work and will leave the page.

**6 - Performance audit**: For example if the page loads slowly users might not wait for the full loading. If SEO is bad it could affect google indexing and might affect traffic. And many more…
