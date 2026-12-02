namespace Ubiq.Voip.Implementations
{
    public static class PeerConnectionImplFactory
    {
        public static IPeerConnectionImpl Create()
        {
#if UBIQ_DISABLE_WEBRTC
            return new Ubiq.Voip.Implementations.NullPeerConnectionImpl();
#else
            return new Ubiq.Voip.Implementations.Dotnet.PeerConnectionImpl();
#endif
        }
    }
}
