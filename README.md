# Google Apps Script: Send SMS/MMS Through Twilio

A Google Apps Script example for sending SMS/MMS using the Twilio API.

## Features
- Send SMS/MMS to a single recipient
- Credentials stored securely in Script Properties

## Setup
1. Create a new Apps Script project (https://script.google.com/).
2. Copy `sms.gs` into your project.
3. In **Project Settings → Script Properties**, add:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_FROM_NUMBER` (E.164 format, e.g., `+15551234567`)

4. Save and run `testSendSMS()` to verify.

## Example
```javascript
sendSMS("+15551234567", "Hello from Apps Script + Twilio!");
```

## License
MIT License
