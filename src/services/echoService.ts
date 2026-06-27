import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Declare Pusher on window for TypeScript
declare global {
  interface Window {
    Pusher: typeof Pusher;
  }
}
window.Pusher = Pusher;

class EchoService {
  private echo: Echo<'reverb'> | null = null;
  private currentToken: string | null = null;
  private connectionState: string = 'disconnected';
  private listeners: ((state: string) => void)[] = [];

  public getEcho(token: string): Echo<'reverb'> {
    // If we already have an instance with the same token, return it
    if (this.echo && this.currentToken === token) {
      return this.echo;
    }

    // If we have an instance but the token changed, disconnect it
    if (this.echo) {
      this.echo.disconnect();
    }

    // Create a new instance
    this.currentToken = token;
    this.echo = new Echo({
      broadcaster: 'reverb',
      key: import.meta.env.VITE_REVERB_APP_KEY,
      wsHost: import.meta.env.VITE_REVERB_HOST,
      wsPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),
      wssPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),
      forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
      enabledTransports: ['ws', 'wss'],
      authEndpoint: `${import.meta.env.VITE_API_URL ?? 'http://localhost:8000'}/api/broadcasting/auth`,
      auth: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    });

    this.echo.connector.pusher.connection.bind('state_change', (states: { current: string }) => {
      this.connectionState = states.current;
      this.notifyListeners();
    });

    return this.echo;
  }

  public getConnectionState() {
    return this.connectionState;
  }

  public onConnectionStateChange(callback: (state: string) => void) {
    this.listeners.push(callback);
    callback(this.connectionState);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(cb => cb(this.connectionState));
  }

  public disconnect() {
    if (this.echo) {
      this.echo.disconnect();
      this.echo = null;
      this.currentToken = null;
    }
  }
}

export const echoService = new EchoService();
