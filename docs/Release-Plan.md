# Release Plan – Nexus X (App Store & Play Store)

## 1. Milestones
| Phase | Target Date | Deliverables |
| ----- | ----------- | ------------ |
| Alpha (Internal) | T0 + 8 weeks | Core chat, OTP login, manual wallet lookup, basic Nexus Connect webview, internal TestFlight/Play Internal sharing |
| Beta (Closed) | T0 + 14 weeks | Anonymous mode, auto-delete, partner notifications, push alerts, telemetry, crash reporting |
| Pre-Launch (Soft) | T0 + 18 weeks | Store listings, localization (EN), production backend hardening, security review complete |
| GA Launch | T0 + 20 weeks | Public App Store & Play Store release, marketing site, support workflows |
| Post-GA (T0 + 24 weeks) | | Feature hardening, analytics tuning, additional partner integrations |

## 2. Submission Checklist
- ✅ Bundle IDs / Package names registered.
- ✅ App Store Connect + Google Play Console metadata (title, subtitle, keywords, descriptions, screenshots, preview video, privacy policy URL).
- ✅ Age rating questionnaire (crypto reference) completed.
- ✅ Privacy nutrition labels prepared (data collection, tracking disclosures).
- ✅ Beta testers invited via TestFlight/Play Console Closed Testing.

## 3. Store Compliance Considerations
- Provide explanation for crypto wallet access (read-only) in review notes.
- Document anonymous mode & auto-delete behavior for moderation compliance.
- Provide contact info for regulatory inquiries.
- Ensure third-party content (X Traders) adheres to Apple/Google guidelines; include fallback message if service unavailable by region.

## 4. Release Engineering Steps
1. Freeze main branch 5 days before submission; only critical fixes allowed.
2. Run CI/CD pipeline: lint, tests, typecheck, E2E, bundle size audit.
3. Expo EAS build profiles (staging, production) generate signed artifacts (.ipa, .aab).
4. Upload builds to App Store Connect/TestFlight and Play Console Internal track.
5. Complete store questionnaires, attach compliance notes, submit for review.
6. Monitor review feedback; address within 24 hours.
7. After approval, schedule coordinated release (use phased release for iOS, staged rollout 20% for Android).

## 5. Rollback Strategy
- Retain previous stable build in both stores; if severe issue arises during rollout, halt and revert to prior build.
- Backend feature flags to disable Nexus Connect partner routes or wallet providers independently.
- Use forced update flag only for critical security fixes.

## 6. Post-Release Monitoring
- Track crash-free sessions (>99.5%), chat latency, wallet lookup success, DAU.
- Customer support channels (in-app + email) monitored 24/7 for first two weeks.
- Weekly release retro to capture issues/lessons learned.

## 7. Future Enhancements
- Regional store expansion beyond initial markets.
- Multi-language store metadata.
- Automated ASO experimentation for keywords/screenshots.
