const getDeviceId = () => {
  if (typeof window === "undefined") return "";

  let deviceId = localStorage.getItem("device-id");

  if (!deviceId) {
    // ✅ fallback UUID generator
    deviceId = "xxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });

    localStorage.setItem("device-id", deviceId);
  }

  return deviceId;
};