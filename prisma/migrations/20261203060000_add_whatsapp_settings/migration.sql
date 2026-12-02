-- Add WhatsApp Floating Contact Widget configuration fields to BusinessSettings
ALTER TABLE "BusinessSettings"
ADD COLUMN IF NOT EXISTS "whatsappEnabled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN IF NOT EXISTS "whatsappUrl" TEXT NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS "whatsappMessage" TEXT NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS "whatsappTooltip" TEXT NOT NULL DEFAULT 'Chat with us on WhatsApp';
