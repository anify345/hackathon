from twilio.rest import Client

ACCOUNT_SID = 'AC68f78a78283593741c543bd96c171861'
AUTH_TOKEN = 'e580df381eabb360f12e1ab5501cb993'
TWILIO_WHATSAPP = "whatsapp:+14155238886"

client = Client(ACCOUNT_SID, AUTH_TOKEN)

patient_number = '9779820516260'

def send_whatsapp_message(to, body):
    message = client.messages.create(
        body=body,
        from_=TWILIO_WHATSAPP,
        to=f'whatsapp:+{to}'
    )
    return message.sid
send_whatsapp_message(patient_number, 'Hello from Medi-Guard! This is your mediguard service reminding you to take your medication on time. Stay healthy!')

