const wakeLock = navigator.wakeLock
if (wakeLock) {
  const request = wakeLock.request.bind(wakeLock)
  const requests = []
  window.screenWakeLockRequests = requests
  wakeLock.request = type => {
    const result = request(type)
    requests.push(result)
    return result
  }
}
