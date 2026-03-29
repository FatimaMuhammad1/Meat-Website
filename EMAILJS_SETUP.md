# Contact Form - Email Setup Guide

## What This Does

Your FrostHalal website has a contact form that allows customers to:
- Fill in their name, email, phone, and message
- Send inquiries directly to your business
- Get automatic confirmation that their message was received
- Receive responses within 24 hours

The contact form is integrated with **EmailJS**, which sends emails automatically when someone submits the form.

## How to Set It Up

### Step 1: Create an EmailJS Account
Visit emailjs.com and create a free account. This service handles sending emails from your website.

### Step 2: Get Your Unique Public Key
Once logged in, go to your Account settings and copy your Public Key. This is like your website's permission to send emails.

### Step 3: Connect Your Email Provider
Link your Gmail, Outlook, or any email service to EmailJS. This tells EmailJS which email inbox should receive the contact form submissions.

### Step 4: Create an Email Template
Design how the email should look when customers submit the form. Include fields for:
- Customer's name
- Customer's email  
- Customer's phone number
- Subject of their inquiry
- Their full message

### Step 5: Add Your Keys to the Website
Once you have:
- Your Public Key
- Your Service ID (from your email provider)
- Your Template ID (from your email template)

Replace the placeholder values in the contact form code with your actual keys.

## That's It

Once set up, whenever someone fills out the contact form on your website, an email will automatically be sent to your inbox with their information. You can then reply to them directly.
