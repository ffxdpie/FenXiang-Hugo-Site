function FindProxyForURL(url, host) {
  if (
    isPlainHostName(host) ||
    shExpMatch(host, "192.168.*") ||
    shExpMatch(host, "10.*") ||
    shExpMatch(host, "172.16.*") ||
    host === "127.0.0.1"
  ) {
    return "DIRECT";
  }
  return "PROXY 127.0.0.1:10809; DIRECT";
}