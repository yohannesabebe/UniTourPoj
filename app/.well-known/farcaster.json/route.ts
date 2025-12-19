function withValidProperties(
  properties: Record<string, undefined | string | string[]>
) {
  return Object.fromEntries(
    Object.entries(properties).filter(([_, value]) =>
      Array.isArray(value) ? value.length > 0 : !!value
    )
  );
}

export async function GET() {
  const URL = process.env.NEXT_PUBLIC_URL as string;
  return Response.json({
    accountAssociation: {
      header:
        "eyJmaWQiOjEwMjM1MjQsInR5cGUiOiJjdXN0b2R5Iiwia2V5IjoiMHhkNzIwYjM2MDREYjYxMTg4RDJEMGExRDczZmJhZjFDQzMxMjJkNmE5In0",
      payload: "eyJkb21haW4iOiJ1bmktdG91ci1wb2oxLnZlcmNlbC5hcHAifQ",
      signature:
        "dQAlV3W/VoQM4KSUrclcbBabafTuz8fmD5Ie01O8TvMH03U1X0OI9A3io6+2EKqBzm3AuwVDu/g8D31fw2K6Dxw=",
    },
    miniapp: {
      version: "1",
      name: "Example Mini App",
      homeUrl: "https://ex.co",
      iconUrl: "https://ex.co/i.png",
      splashImageUrl: "https://ex.co/l.png",
      splashBackgroundColor: "#000000",
      webhookUrl: "https://ex.co/api/webhook",
      subtitle: "Fast, fun, social",
      description: "A fast, fun way to challenge friends in real time.",
      screenshotUrls: [
        "https://ex.co/s1.png",
        "https://ex.co/s2.png",
        "https://ex.co/s3.png",
      ],
      primaryCategory: "social",
      tags: ["example", "miniapp", "baseapp"],
      heroImageUrl: "https://ex.co/og.png",
      tagline: "Play instantly",
      ogTitle: "Example Mini App",
      ogDescription: "Challenge friends in real time.",
      ogImageUrl: "https://ex.co/og.png",
      noindex: true,
    },
  }); // see the next step for the manifest_json_object
}
