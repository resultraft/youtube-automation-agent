const { Database } = require('../database/db');
const profile = require('../config/autopilot-profile.json');

async function main() {
  const db = new Database();
  await db.initialize();
  try {
    const strategy = profile.channelStrategy;
    await db.saveChannelStrategy({
      objective: strategy.objective,
      audience: strategy.audience,
      valueProposition: strategy.valueProposition,
      contentPillars: strategy.contentPillars,
      cadencePerWeek: strategy.cadencePerWeek,
      videosPerRun: profile.dailyVideoLimit,
      defaultFormat: strategy.defaultFormat,
      defaultLength: strategy.defaultLength,
      successMetric: strategy.successMetric,
      primaryKpi: strategy.primaryKpi,
      targetWindowDays: strategy.targetWindowDays,
      outcomeCurrency: strategy.outcomeCurrency,
      constraints: strategy.constraints,
      status: strategy.status
    });

    const settings = {
      approval_required: 'true',
      max_daily_posts: String(profile.dailyVideoLimit),
      content_buffer_days: String(profile.contentBufferDays),
      channel_timezone: profile.timezone,
      autopilot_approval_mode: profile.approvalMode,
      autopilot_formats: JSON.stringify(profile.formats),
      autopilot_niches: JSON.stringify(profile.niches)
    };
    for (const [key, value] of Object.entries(settings)) {
      await db.setSetting(key, value, 'Applied by config/autopilot-profile.json');
    }

    console.log('Autopilot profile applied.');
    console.log(JSON.stringify({
      approvalMode: profile.approvalMode,
      dailyVideoLimit: profile.dailyVideoLimit,
      niches: profile.niches,
      formats: profile.formats,
      timezone: profile.timezone
    }, null, 2));
  } finally {
    await db.close();
  }
}

main().catch(error => {
  console.error('Failed to apply autopilot profile:', error);
  process.exitCode = 1;
});
