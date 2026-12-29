// Функция проверки, вписывается ли встреча в рабочий день
function isMeetingInWorkDay(workStart, workEnd, meetingStart, duration) {
  const parseTime = function (timeStr) {
    const parts = timeStr.split(':');
    const hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    return hours * 60 + minutes;
  };

  const workStartMinutes = parseTime(workStart);
  const workEndMinutes = parseTime(workEnd);
  const meetingStartMinutes = parseTime(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + duration;

  return meetingStartMinutes >= workStartMinutes && meetingEndMinutes <= workEndMinutes;
}

isMeetingInWorkDay('08:00', '17:30', '14:00', 90);
isMeetingInWorkDay('8:0', '10:0', '8:0', 120);
isMeetingInWorkDay('08:00', '14:30', '14:00', 90);
isMeetingInWorkDay('14:00', '17:30', '08:0', 90);
isMeetingInWorkDay('8:00', '17:30', '08:00', 900);
