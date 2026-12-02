export interface RestaurantStatus {
  isOpen: boolean;
  statusTextTR: string;
  statusTextEN: string;
  subTextTR: string;
  subTextEN: string;
}

export function getRestaurantLiveStatus(): RestaurantStatus {
  const now = new Date();
  // Turkey is UTC+3 (Europe/Istanbul)
  const turkeyTimeStr = now.toLocaleTimeString('en-US', {
    timeZone: 'Europe/Istanbul',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit'
  });

  const [hoursStr, minutesStr] = turkeyTimeStr.split(':');
  const currentDecimalTime = parseInt(hoursStr, 10) + parseInt(minutesStr, 10) / 60;

  // Open 08:30 to 19:00
  const openTime = 8.5;  // 08:30
  const closeTime = 19.0; // 19:00

  const isOpen = currentDecimalTime >= openTime && currentDecimalTime < closeTime;

  if (isOpen) {
    return {
      isOpen: true,
      statusTextTR: "Şu An Açık",
      statusTextEN: "Open Now",
      subTextTR: "Bugün 19:00'a kadar açığız",
      subTextEN: "Open today until 19:00"
    };
  } else {
    return {
      isOpen: false,
      statusTextTR: "Şu An Kapalı",
      statusTextEN: "Closed Now",
      subTextTR: "Açılış: Yarın 08:30",
      subTextEN: "Opens tomorrow at 08:30"
    };
  }
}
