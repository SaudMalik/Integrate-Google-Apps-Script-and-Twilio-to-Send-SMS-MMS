/**
 * Twilio SMS/MMS Sender - Google Apps Script
 * Template for sending SMS/MMS via Twilio API.
 */

/**
 * Send a single SMS/MMS message using Twilio.
 * @param {string} to - Recipient's phone number in E.164 format (e.g. +15551234567).
 * @param {string} body - Text content of the SMS.
 * @param {string} [imgUrl] - Public image URL for MMS.
 * @returns {Object} API response from Twilio.
 */
function sendSMS(to, body, imgUrl) {
  var accountSid = PropertiesService.getScriptProperties().getProperty('TWILIO_ACCOUNT_SID');
  var authToken = PropertiesService.getScriptProperties().getProperty('TWILIO_AUTH_TOKEN');
  var fromNumber = PropertiesService.getScriptProperties().getProperty('TWILIO_FROM_NUMBER');
  
  if (!accountSid || !authToken || !fromNumber) {
    throw new Error("Missing Twilio credentials in Script Properties.");
  }

  var payload = {
    To: formatPhoneNumber(to),
    From: fromNumber,
    Body: body
  };

  if (imgUrl) {
    payload.MediaUrl = imgUrl;
  }

  var options = {
    method: "post",
    payload: payload,
    headers: {
      Authorization: "Basic " + Utilities.base64Encode(accountSid + ":" + authToken)
    }
  };

  var url = "https://api.twilio.com/2010-04-01/Accounts/" + accountSid + "/Messages.json";
  var response = UrlFetchApp.fetch(url, options);
  return JSON.parse(response.getContentText());
}

/**
 * Helper: Format phone numbers to E.164.
 */
function formatPhoneNumber(num) {
  if (num.startsWith("+")) return num;
  // Default country code +1, adjust if needed
  return "+1" + num.replace(/\D/g, "");
}

/**
 * Example: Send test SMS.
 */
function testSendSMS() {
  var to = "+15551234567";
  var message = "Hello from Google Apps Script + Twilio!";
  var result = sendSMS(to, message);
  Logger.log(result);
}

/**
 * Helper: Set Twilio credentials in Script Properties (one-time setup).
 */
function setTwilioSecretsExample_() {
  var props = PropertiesService.getScriptProperties();
  props.setProperty('TWILIO_ACCOUNT_SID', 'YOUR_TWILIO_ACCOUNT_SID');
  props.setProperty('TWILIO_AUTH_TOKEN', 'YOUR_TWILIO_AUTH_TOKEN');
  props.setProperty('TWILIO_FROM_NUMBER', '+15551234567');
}
