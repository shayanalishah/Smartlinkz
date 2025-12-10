export default function handler(req, res) {
  const map = {
    "c59655": "https://applocked.org/sl/yzoq9?aff_click_id={replace_it}&sub_aff_id={replace_it}",
    "toolucky66792": "https://lockedapp.org/sl/zy2mv?aff_click_id={replace_it}&sub_aff_id={replace_it}",
    "iphone17": "https://applocked.org/sl/yzrl9?aff_click_id={replace_it}&sub_aff_id={replace_it}",
    "cashapp": "https://applocked.org/sl/9oz5k?aff_click_id={replace_it}&sub_aff_id={replace_it}"
  };

  const id = req.query.id;
  const dest = map[id];

  if (!dest) {
    return res.status(404).json({ error: "Unknown link id" });
  }

  const clickId = req.query.aff_click_id || req.query.ad_id || ("r" + Date.now().toString(36));
  const subId = req.query.sub_aff_id || req.query.adset_id || req.query.campaign_id || clickId;

  let final = dest.replace(/{replace_it}/g, encodeURIComponent(clickId));

  const UTM_KEYS = [
    "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
    "fbclid", "gclid", "msclkid", "campaign_id", "adset_id", "ad_id", "src"
  ];

  const u = new URL(final);

  u.searchParams.set("aff_click_id", clickId);
  u.searchParams.set("sub_aff_id", subId);

  for (const k of UTM_KEYS) {
    if (req.query[k] && !u.searchParams.has(k)) {
      u.searchParams.set(k, req.query[k]);
    }
  }

  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Referrer-Policy", "no-referrer");

  return res.redirect(302, u.toString());
}
