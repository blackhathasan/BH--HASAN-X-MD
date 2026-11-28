const settings = require('../settings');
const { getSudoList } = require('./index');

function cleanPhone(value) {
    if (typeof value !== 'string') return '';
    const withoutDevice = value.split(':')[0];
    const localPart = withoutDevice.split('@')[0];
    return localPart.replace(/\D/g, '');
}

function isConfiguredOwner(senderId) {
    const ownerNumber = cleanPhone(String(settings.ownerNumber || ''));
    return Boolean(ownerNumber && cleanPhone(senderId) === ownerNumber);
}

async function isOwnerOrSudo(senderId, sock = null, chatId = null) {
    if (typeof senderId !== 'string' || !senderId) return false;

    if (isConfiguredOwner(senderId)) return true;

    // LID identities do not contain a phone number. Only trust an exact LID-to-JID
    // mapping supplied by group metadata; never infer ownership from the bot's LID
    // or from the mere presence of the owner in a group.
    if (senderId.endsWith('@lid') && sock && chatId && chatId.endsWith('@g.us')) {
        try {
            const metadata = await sock.groupMetadata(chatId);
            const participant = (metadata.participants || []).find(item => item.lid === senderId);
            if (participant && isConfiguredOwner(participant.id || '')) return true;
        } catch (error) {
            console.error('[isOwner] Could not resolve sender LID:', error);
        }
    }

    try {
        const sudoList = await getSudoList();
        const senderPhone = cleanPhone(senderId);
        return sudoList.some(entry => {
            if (typeof entry !== 'string') return false;
            // Preserve exact JID matching for non-phone IDs, while accepting the
            // common phone-number and device-qualified JID forms.
            return entry === senderId || (senderPhone && cleanPhone(entry) === senderPhone);
        });
    } catch (error) {
        console.error('[isOwner] Could not check sudo list:', error);
        return false;
    }
}

module.exports = isOwnerOrSudo;
