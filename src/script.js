const TAIWAN_OFFSET_MINUTES = 8 * 60; // UTC+8

function parseOffsetMinutes(str) {
  // Matches "UTC-08:00" or similar
  const m = str.match(/UTC([+-]\d{2}):(\d{2})/);
  if (!m) return 0;
  const sign = m[1][0] === '-' ? -1 : 1;
  const h = parseInt(m[1].slice(1), 10);
  const mm = parseInt(m[2], 10);
  return sign * (h * 60 + mm);
}

function convert({ srcDate, srcTime, srcOffset, targetOffset, outDate, outTime }) {
  if (!srcDate.value || !srcTime.value) {
    alert("請完整輸入日期與時間 (Please enter both date and time)");
    return;
  }

  const [y, m, d] = srcDate.value.split('-').map(Number);
  const [hh, mm] = srcTime.value.split(':').map(Number);

  // Create Date object in UTC from source inputs
  // Note: Date.UTC months are 0-indexed
  const localAsUtc = Date.UTC(y, m - 1, d, hh, mm);
  
  // Adjust logic: 
  // 1. Get absolute UTC time by subtracting source offset
  // Src Time - Src Offset = True UTC
  const trueUtc = localAsUtc - srcOffset * 60000;
  
  // 2. Add target offset to get target local time
  const targetTime = new Date(trueUtc + targetOffset * 60000);

  // Format outputs
  const pad = n => String(n).padStart(2, '0');
  outDate.value = `${targetTime.getUTCFullYear()}-${pad(targetTime.getUTCMonth() + 1)}-${pad(targetTime.getUTCDate())}`;
  outTime.value = `${pad(targetTime.getUTCHours())}:${pad(targetTime.getUTCMinutes())}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const dateA = document.getElementById('dateA');
  const timeA = document.getElementById('timeA');
  const tzA = document.getElementById('tzA');
  const btnAToTaiwan = document.getElementById('btnAToTaiwan');

  const dateB = document.getElementById('dateB');
  const timeB = document.getElementById('timeB');
  const tzB = document.getElementById('tzB');
  const btnTaiwanToTarget = document.getElementById('btnTaiwanToTarget');

  // Logic 1: Block A (Global) -> Block B (Taiwan)
  btnAToTaiwan.addEventListener('click', () => {
    convert({
      srcDate: dateA,
      srcTime: timeA,
      srcOffset: parseOffsetMinutes(tzA.value),
      targetOffset: TAIWAN_OFFSET_MINUTES,
      outDate: dateB,
      outTime: timeB
    });
    // Sync Block B timezone display to Taiwan just in case, though it is usually fixed or selected
    tzB.value = "UTC+08:00"; 
  });

  // Logic 2: Block B (Taiwan) -> Block A (Global)
  btnTaiwanToTarget.addEventListener('click', () => {
    // For this direction, Block B is source (Taiwan), Block A is target (Global)
    // But we are outputting to Block A's fields based on Block A's timezone selection
    
    // NOTE: In the MVP HTML logic, the user selects target timezone in Block B's dropdown?
    // Let's re-read PRD functional requirement 1.
    // "Block B -> Block A: Convert Block B (Taiwan) to Block A displayed target timezone."
    
    // However, the original MVP HTML had a confusing UX where Block B also had a dropdown. 
    // Let's look at the MVP HTML logic again to match behavior or improve it if PRD says strictly.
    // PRD says: "Right (Block B): Taiwan -> Target Timezone". 
    // And "Conversion applies... updating specific fields".
    
    // Let's simplify and improve UX based on common sense + PRD.
    // Usually a converter has: [Left Side] <-> [Right Side].
    // If I convert Left -> Right, I use Left Time + Left TZ -> Right Time + Right TZ.
    // If I convert Right -> Left, I use Right Time + Right TZ -> Left Time + Left TZ.
    
    // PRD: "Block B -> Block A: Convert Block B (Taiwan Time) to Block A displayed target timezone."
    // This implies we take DateB/TimeB (assumed Taiwan) -> convert to TzA's timezone -> put result in DateA/TimeA.
    
    convert({
      srcDate: dateB,
      srcTime: timeB,
      srcOffset: TAIWAN_OFFSET_MINUTES, // Block B is always Taiwan source
      targetOffset: parseOffsetMinutes(tzA.value), // Target is Block A's selection
      outDate: dateA,
      outTime: timeA
    });
  });
});
