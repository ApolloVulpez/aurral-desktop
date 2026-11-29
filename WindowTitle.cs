namespace Aurral.App;

internal static class WindowTitle
{
    // Song first: the taskbar thumbnail cuts long titles, so the artist and app name go last.
    internal static string Compose(string appName, TrayControls.NowPlaying? track)
    {
        var title = Clean(track?.Title);
        if (track is null || title.Length == 0) return appName;

        var line = string.Join(" · ", new[] { title, Clean(track.Artist), appName }.Where(part => part.Length > 0));
        if (track.Preview) line = $"(Preview) {line}";
        if (track.Paused) line = $"(Paused) {line}";
        return line;
    }

    private static string Clean(string? value) =>
        string.Join(' ', (value ?? "").Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
}
