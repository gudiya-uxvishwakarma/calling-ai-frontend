import CallLog from '../models/CallLog.js';
import Settings from '../models/Settings.js';

// Handle Follow-up Logic
export async function handleFollowUp(callLog) {
  try {
    const settings = await Settings.findOne();
    const maxRetries = settings?.retryCount || 3;

    switch (callLog.result) {
      case 'interested':
        console.log(`✅ Lead Interested: ${callLog.name} - Schedule Meeting`);
        // TODO: Integrate with calendar/CRM
        break;

      case 'not-interested':
        console.log(`❌ Lead Not Interested: ${callLog.name} - Close Lead`);
        // Mark lead as closed
        break;

      case 'callback':
        console.log(`📞 Callback Requested: ${callLog.name} - Schedule Callback`);
        // TODO: Schedule callback
        break;

      case 'no-response':
        if (callLog.retryCount < maxRetries) {
          console.log(`🔄 No Response: ${callLog.name} - Retry ${callLog.retryCount + 1}/${maxRetries}`);
          // Schedule retry
          await scheduleRetry(callLog);
        } else {
          console.log(`⏹️ Max Retries Reached: ${callLog.name} - Close Lead`);
        }
        break;

      default:
        console.log(`ℹ️ Unknown Result: ${callLog.result}`);
    }
  } catch (error) {
    console.error('Follow-up Service Error:', error);
  }
}

// Schedule Retry
async function scheduleRetry(callLog) {
  try {
    // Create new call log for retry
    const retryLog = new CallLog({
      campaignId: callLog.campaignId,
      leadId: callLog.leadId,
      name: callLog.name,
      phone: callLog.phone,
      status: 'pending',
      retryCount: callLog.retryCount + 1
    });
    
    await retryLog.save();
    console.log(`Retry scheduled for ${callLog.name}`);
  } catch (error) {
    console.error('Retry Schedule Error:', error);
  }
}

// Check if within calling hours
export function isWithinCallingHours(settings) {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  const startTime = settings?.callTimingStart || '09:00';
  const endTime = settings?.callTimingEnd || '18:00';
  
  return currentTime >= startTime && currentTime <= endTime;
}
