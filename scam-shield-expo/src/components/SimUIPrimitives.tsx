import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { LockIcon, QrMockIcon, WarnIcon } from '@/components/Icons';
import type { InspectableClue, Scenario, ScenarioStep } from '@/data/scenarios.schema';
import { COLORS, RADII, getBodyFont, type LanguageCode } from '@/theme/tokens';

export interface RegionSharedProps {
  scenario?: Scenario;
  useVariant?: boolean;
  step: ScenarioStep;
  lang: LanguageCode;
  isFrozen: boolean;
  reducedMotion: boolean;
  inspectedFlagIds: string[];
  activeSpotlightRegionKeys?: Set<string>;
  flagNumberByRegion?: Record<string, number>;
  onInspectClue?: (clue: InspectableClue) => void;
}

export type RegionRenderer = React.ComponentType<
  RegionSharedProps & {
    regionKey: string;
    style?: object;
    children: React.ReactNode;
  }
>;

const MONO_CODE_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'ui-monospace, Menlo, monospace',
});

// 1. Reusable Chat Thread Primitive (LinkedPro, HeartBeat, Diskord, InstaGramm)
export function SimChatThread({
  WrapRegion,
  sharedProps,
  lang,
  themeTone,
  platformName,
  contactName,
  contactSub,
  statusPill,
  bubbles,
  embedCard,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  themeTone: 'linkedin' | 'dating' | 'discord' | 'insta';
  platformName: string;
  contactName: string;
  contactSub: string;
  statusPill?: string;
  bubbles: {
    regionKey?: string;
    text: string;
    time?: string;
    outgoing?: boolean;
    accent?: boolean;
  }[];
  embedCard?: {
    regionKey?: string;
    title: string;
    subtitle: string;
    linkText: string;
    danger?: boolean;
  };
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });
  const isDark = themeTone === 'discord';
  const headerBg =
    themeTone === 'linkedin'
      ? '#1E3A8A'
      : themeTone === 'dating'
      ? '#9D174D'
      : themeTone === 'discord'
      ? '#1E1F22'
      : '#111827';
  const bodyBg = isDark ? '#2B2D31' : '#F8FAFC';

  return (
    <View style={[styles.fill, { backgroundColor: bodyBg }]}>
      <View style={[styles.chatHeader, { backgroundColor: headerBg }]}>
        <View style={styles.avatarCircle}>
          <Text style={[styles.avatarInitial, fBody('700')]}>
            {(contactName.trim()[0] || '?').toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.chatHeaderName, fBody('700')]} numberOfLines={1}>
            {contactName}
          </Text>
          <Text style={[styles.chatHeaderSub, fBody('400')]} numberOfLines={1}>
            {platformName} · {contactSub}
          </Text>
        </View>
        {statusPill ? (
          <View style={styles.headerPill}>
            <Text style={[styles.headerPillText, fBody('700')]}>{statusPill}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.chatBody}>
        {bubbles.map((b, i) => {
          const bubbleStyle = [
            styles.chatBubble,
            isDark ? styles.chatBubbleDark : styles.chatBubbleLight,
            b.outgoing && styles.chatBubbleOut,
            b.accent && styles.chatBubbleAccent,
          ];
          const textColor = isDark && !b.outgoing && !b.accent ? '#F2F3F5' : '#18202C';
          const content = (
            <View>
              <Text style={[styles.bubbleText, fBody('400'), { color: textColor }]}>{b.text}</Text>
              {b.time ? (
                <Text
                  style={[
                    styles.bubbleTime,
                    fBody('400'),
                    isDark && !b.accent ? { color: '#949BA4' } : null,
                  ]}
                >
                  {b.time}
                </Text>
              ) : null}
            </View>
          );

          const renderedBubble = (
            <View key={i} style={bubbleStyle}>
              {content}
            </View>
          );

          if (b.regionKey) {
            return (
              <WrapRegion key={i} regionKey={b.regionKey} {...sharedProps}>
                {renderedBubble}
              </WrapRegion>
            );
          }
          return renderedBubble;
        })}

        {embedCard ? (
          embedCard.regionKey ? (
            <WrapRegion regionKey={embedCard.regionKey} {...sharedProps}>
              <View
                style={[
                  styles.embedBox,
                  embedCard.danger && styles.embedBoxDanger,
                  isDark && !embedCard.danger && { backgroundColor: '#1E1F22', borderColor: '#3F4147' },
                ]}
              >
                <Text
                  style={[
                    styles.embedTitle,
                    fBody('700'),
                    isDark && !embedCard.danger ? { color: '#FFFFFF' } : null,
                  ]}
                >
                  {embedCard.title}
                </Text>
              <Text
                style={[
                  styles.embedSub,
                  fBody('400'),
                  isDark && !embedCard.danger ? { color: '#CBD5E1' } : null,
                ]}
              >
                {embedCard.subtitle}
              </Text>
              <Text style={[styles.embedLink, fBody('700')]}>{embedCard.linkText}</Text>
              </View>
            </WrapRegion>
          ) : (
            <View style={[styles.embedBox, embedCard.danger && styles.embedBoxDanger]}>
              <Text style={[styles.embedTitle, fBody('700')]}>{embedCard.title}</Text>
              <Text style={[styles.embedSub, fBody('400')]}>{embedCard.subtitle}</Text>
              <Text style={[styles.embedLink, fBody('700')]}>{embedCard.linkText}</Text>
            </View>
          )
        ) : null}
      </View>
    </View>
  );
}

// 2. Reusable Permission / Biometric / QR Authorization Dialog Primitive
export function SimPermissionPrompt({
  WrapRegion,
  sharedProps,
  lang,
  darkMode = false,
  appTitle,
  originUrl,
  originRegionKey,
  heading,
  warningText,
  rows,
  qrSection,
  actionLabel,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  darkMode?: boolean;
  appTitle: string;
  originUrl: string;
  originRegionKey?: string;
  heading: string;
  warningText: string;
  rows: { label: string; regionKey?: string; danger?: boolean }[];
  qrSection?: { label: string; regionKey?: string };
  actionLabel: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });
  const bg = darkMode ? '#111827' : '#F8FAFC';
  const cardBg = darkMode ? '#1E293B' : '#FFFFFF';
  const textPrimary = darkMode ? '#F8FAFC' : '#18202C';
  const textMuted = darkMode ? '#CBD5E1' : '#525A66';

  return (
    <View style={[styles.fill, { backgroundColor: bg, padding: 12, gap: 10 }]}>
      <View style={styles.urlRowBar}>
        {originRegionKey ? (
          <WrapRegion regionKey={originRegionKey} {...sharedProps}>
            <View style={styles.urlRowPill}>
              <Text style={styles.urlBang}>!</Text>
              <Text style={[styles.urlValue, fBody('600')]} numberOfLines={2}>
                {originUrl}
              </Text>
            </View>
          </WrapRegion>
        ) : (
          <View style={styles.urlRowPill}>
            <LockIcon size={12} color="#525A66" />
            <Text style={[styles.urlValue, fBody('600')]} numberOfLines={1}>
              {appTitle} · {originUrl}
            </Text>
          </View>
        )}
      </View>

      <View style={[styles.permCard, { backgroundColor: cardBg, borderColor: darkMode ? '#334155' : '#CBD5E1' }]}>
        <Text style={[styles.permAppTag, fBody('700'), { color: darkMode ? '#93C5FD' : '#1D4ED8' }]}>
          {appTitle}
        </Text>
        <Text style={[styles.permHeading, fBody('700'), { color: textPrimary }]}>{heading}</Text>
        <Text style={[styles.permWarnLine, fBody('600'), { color: textMuted }]}>{warningText}</Text>

        {qrSection ? (
          <WrapRegion regionKey={qrSection.regionKey || ''} {...sharedProps}>
            <View style={[styles.qrAuthCard, { borderWidth: 0 }]}>
              <View style={styles.qrFrame}>
                <QrMockIcon size={58} />
              </View>
              <Text style={[styles.qrCaptionText, fBody('700')]}>{qrSection.label}</Text>
            </View>
          </WrapRegion>
        ) : null}

        <View style={{ gap: 6 }}>
          {rows.map((r, i) => {
            const box = (
              <View style={[styles.permItemBox, r.danger && styles.permItemDanger]}>
                <Text style={[styles.permBullet, fBody('700')]}>{r.danger ? '!' : '•'}</Text>
                <Text style={[styles.permItemText, fBody('600')]}>{r.label}</Text>
              </View>
            );
            return r.regionKey ? (
              <WrapRegion key={i} regionKey={r.regionKey} {...sharedProps}>
                {box}
              </WrapRegion>
            ) : (
              <View key={i}>{box}</View>
            );
          })}
        </View>

        <View style={styles.fakeActionPill}>
          <Text style={[styles.fakeActionPillText, fBody('700')]}>{actionLabel}</Text>
        </View>
      </View>
    </View>
  );
}

// 3. Reusable Notice / Alert Banner Primitive
export function SimNoticeAlert({
  WrapRegion,
  sharedProps,
  lang,
  severity,
  badgeText,
  title,
  body,
  metaLines,
  regionKey,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  severity: 'danger' | 'warn';
  badgeText: string;
  title: string;
  body: string;
  metaLines?: string[];
  regionKey?: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });
  const isDanger = severity === 'danger';
  const box = (
    <View style={[styles.noticeCard, isDanger ? styles.noticeDanger : styles.noticeWarn]}>
      <View style={styles.noticeTopRow}>
        <WarnIcon size={16} color={isDanger ? '#B91C1C' : '#92400E'} />
        <Text
          style={[
            styles.noticeBadge,
            fBody('700'),
            { color: isDanger ? '#991B1B' : '#92400E' },
          ]}
        >
          {badgeText}
        </Text>
      </View>
      <Text style={[styles.noticeTitle, fBody('700')]}>{title}</Text>
      <Text style={[styles.noticeBody, fBody('400')]}>{body}</Text>
      {metaLines?.map((m, idx) => (
        <Text key={idx} style={[styles.noticeMeta, fBody('600')]}>
          {m}
        </Text>
      ))}
    </View>
  );

  if (regionKey) {
    return (
      <WrapRegion regionKey={regionKey} {...sharedProps}>
        {box}
      </WrapRegion>
    );
  }
  return box;
}

// 4. Reusable Payment / Bill / UPI Sheet Primitive
export function SimPaymentSheet({
  WrapRegion,
  sharedProps,
  lang,
  headerLabel,
  partyLine,
  lineItems,
  totalLabel,
  totalAmount,
  totalRegionKey,
  footnote,
  actionLabel,
  actionRegionKey,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  headerLabel: string;
  partyLine: string;
  lineItems: { label: string; value: string }[];
  totalLabel: string;
  totalAmount: string;
  totalRegionKey?: string;
  footnote?: string;
  actionLabel: string;
  actionRegionKey?: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });
  const totalBlock = (
    <View style={styles.billTotalRow}>
      <Text style={[styles.billTotalLabel, fBody('700')]}>{totalLabel}</Text>
      <Text style={[styles.billTotalAmount, fBody('700')]}>{totalAmount}</Text>
    </View>
  );

  return (
    <View style={styles.paySheetCard}>
      <Text style={[styles.payHeaderTag, fBody('700')]}>{headerLabel}</Text>
      <Text style={[styles.payPartyLine, fBody('600')]}>{partyLine}</Text>

      <View style={styles.lineItemsWrap}>
        {lineItems.map((it, i) => (
          <View key={i} style={styles.lineItemRow}>
            <Text style={[styles.lineItemName, fBody('400')]}>
              {it.label}
            </Text>
            <Text style={[styles.lineItemVal, fBody('600')]}>{it.value}</Text>
          </View>
        ))}
      </View>

      {totalRegionKey ? (
        <WrapRegion regionKey={totalRegionKey} {...sharedProps}>
          {totalBlock}
        </WrapRegion>
      ) : (
        totalBlock
      )}

      {footnote ? <Text style={[styles.payFootnote, fBody('400')]}>{footnote}</Text> : null}

      {actionRegionKey ? (
        <WrapRegion regionKey={actionRegionKey} {...sharedProps}>
          <View style={styles.payActionBox}>
            <Text style={[styles.payActionText, fBody('700')]}>{actionLabel}</Text>
          </View>
        </WrapRegion>
      ) : (
        <View style={styles.payActionBox}>
          <Text style={[styles.payActionText, fBody('700')]}>{actionLabel}</Text>
        </View>
      )}
    </View>
  );
}

// 5. Reusable Repo / Config File Viewer Primitive (Strictly harmless non-functional placeholder strings)
export function SimFileViewer({
  WrapRegion,
  sharedProps,
  lang,
  repoTitle,
  fileTabs,
  files,
  footerWarning,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  repoTitle: string;
  fileTabs: string[];
  files: {
    filename: string;
    regionKey?: string;
    lines: { num: number; code: string; flagged?: boolean }[];
  }[];
  footerWarning: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });

  return (
    <View style={styles.ideShell}>
      <View style={styles.ideTopBar}>
        <Text style={[styles.ideRepoName, fBody('700')]} numberOfLines={1}>
          {repoTitle}
        </Text>
        <View style={styles.ideTabsRow}>
          {fileTabs.map((tab) => (
            <View key={tab} style={styles.ideTabChip}>
              <Text style={[styles.ideTabText, fBody('600')]}>{tab}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.ideFilesCol}>
        {files.map((file) => {
          const codeCard = (
            <View style={[styles.codeBlockBox, file.regionKey ? { borderWidth: 0 } : null]}>
              <Text style={[styles.codeFileLabel, fBody('700')]}>{file.filename}</Text>
              {file.lines.map((ln) => (
                <View
                  key={ln.num}
                  style={[styles.codeLineRow, ln.flagged && styles.codeLineFlagged]}
                >
                  <Text style={styles.codeLineNum}>{ln.num}</Text>
                  <Text
                    style={[
                      styles.codeLineText,
                      ln.flagged && { color: '#FCA5A5' },
                    ]}
                  >
                    {ln.code}
                  </Text>
                </View>
              ))}
            </View>
          );

          return file.regionKey ? (
            <WrapRegion key={file.filename} regionKey={file.regionKey} {...sharedProps}>
              {codeCard}
            </WrapRegion>
          ) : (
            <View key={file.filename}>{codeCard}</View>
          );
        })}
      </View>

      <Text style={[styles.ideFooterNote, fBody('600')]}>{footerWarning}</Text>
    </View>
  );
}

// 6. Reusable Email Inbox Primitive
export function SimEmailInbox({
  WrapRegion,
  sharedProps,
  lang,
  inboxLabel,
  fromName,
  fromEmail,
  fromRegionKey,
  subject,
  badges,
  badgesRegionKey,
  bodyParagraphs,
  ctaLabel,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  inboxLabel: string;
  fromName: string;
  fromEmail: string;
  fromRegionKey?: string;
  subject: string;
  badges?: string[];
  badgesRegionKey?: string;
  bodyParagraphs: string[];
  ctaLabel: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });

  return (
    <View style={[styles.fill, { backgroundColor: COLORS.white }]}>
      <View style={styles.mailHeader}>
        <Text style={[styles.mailProviderTag, fBody('700')]}>{inboxLabel}</Text>
        <Text style={[styles.mailSubject, fBody('700')]}>{subject}</Text>

        {fromRegionKey ? (
          <WrapRegion regionKey={fromRegionKey} {...sharedProps}>
            <View style={styles.mailSenderRow}>
              <Text style={[styles.mailSenderText, fBody('600')]}>
                {fromName} &lt;{fromEmail}&gt;
              </Text>
            </View>
          </WrapRegion>
        ) : (
          <View style={styles.mailSenderRow}>
            <Text style={[styles.mailSenderText, fBody('600')]}>
              {fromName} &lt;{fromEmail}&gt;
            </Text>
          </View>
        )}
      </View>

      <View style={styles.mailBody}>
        {badges && badges.length > 0 ? (
          badgesRegionKey ? (
            <WrapRegion regionKey={badgesRegionKey} {...sharedProps}>
              <View style={styles.mailBadgesWrap}>
                {badges.map((b) => (
                  <View key={b} style={styles.mailClaimBadge}>
                    <Text style={[styles.mailClaimBadgeText, fBody('700')]}>{b}</Text>
                  </View>
                ))}
              </View>
            </WrapRegion>
          ) : (
            <View style={styles.mailBadgesWrap}>
              {badges.map((b) => (
                <View key={b} style={styles.mailClaimBadge}>
                  <Text style={[styles.mailClaimBadgeText, fBody('700')]}>{b}</Text>
                </View>
              ))}
            </View>
          )
        ) : null}

        {bodyParagraphs.map((p, i) => (
          <Text key={i} style={[styles.mailBodyCopy, fBody('400')]}>
            {p}
          </Text>
        ))}

        <View style={styles.mailCtaBtn}>
          <Text style={[styles.mailCtaText, fBody('700')]}>{ctaLabel}</Text>
        </View>
      </View>
    </View>
  );
}

// 7. Reusable APK / Unknown-Source Install Prompt Primitive (e-challan / remote-support / APK traps)
export function SimInstallPrompt({
  WrapRegion,
  sharedProps,
  lang,
  warningTitle,
  appName,
  sourceNote,
  regionKey,
  permissionsHeading,
  permissions,
  cancelLabel,
  installLabel,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  warningTitle: string;
  appName: string;
  sourceNote?: string;
  regionKey: string;
  permissionsHeading: string;
  permissions: string[];
  cancelLabel: string;
  installLabel: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });

  return (
    <View style={styles.installBg}>
      <View style={styles.installCard}>
        <View style={styles.installHeadRow}>
          <WarnIcon color="#B91C1C" size={18} />
          <Text style={[styles.installWarnTitle, fBody('700')]}>{warningTitle}</Text>
        </View>
        <Text style={[styles.installAppName, fBody('700')]}>{appName}</Text>
        {sourceNote ? (
          <Text style={[styles.installSourceNote, fBody('400')]}>{sourceNote}</Text>
        ) : null}
        <WrapRegion regionKey={regionKey} {...sharedProps}>
          <View style={[styles.installPermsBox, { borderWidth: 0 }]}>
            <Text style={[styles.installPermsHead, fBody('700')]}>{permissionsHeading}</Text>
            {permissions.map((perm, idx) => (
              <Text key={idx} style={[styles.installPermItem, fBody('400')]}>
                • {perm}
              </Text>
            ))}
          </View>
        </WrapRegion>
        <View style={styles.installBtnRow}>
          <Text style={[styles.installCancelText, fBody('700')]}>{cancelLabel}</Text>
          <View style={styles.installActionBtn}>
            <Text style={[styles.installActionText, fBody('700')]}>{installLabel}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

// 8. Reusable Mock Browser Page Primitive (visible address bar, optional static camera guide, form fields)
export function SimMockBrowserPage({
  WrapRegion,
  sharedProps,
  lang,
  url,
  urlRegionKey,
  title,
  subtitle,
  noticeText,
  noticeRegionKey,
  cameraGuideText,
  cameraRegionKey,
  fields,
  ctaLabel,
}: {
  WrapRegion: RegionRenderer;
  sharedProps: RegionSharedProps;
  lang: LanguageCode;
  url: string;
  urlRegionKey?: string;
  title: string;
  subtitle?: string;
  noticeText?: string;
  noticeRegionKey?: string;
  cameraGuideText?: string;
  cameraRegionKey?: string;
  fields: {
    label: string;
    placeholder: string;
    regionKey?: string;
  }[];
  ctaLabel: string;
}) {
  const fBody = (w: '400' | '600' | '700' = '400') => ({ fontFamily: getBodyFont(lang, w) });

  return (
    <View style={[styles.fill, { backgroundColor: COLORS.white }]}>
      <View style={styles.browserAddressWrap}>
        {urlRegionKey ? (
          <WrapRegion regionKey={urlRegionKey} {...sharedProps}>
            <View style={styles.browserUrlPill}>
              <LockIcon color="#64748B" size={12} />
              <Text style={[styles.browserUrlText, fBody('600')]} numberOfLines={1}>
                {url}
              </Text>
            </View>
          </WrapRegion>
        ) : (
          <View style={styles.browserUrlPill}>
            <LockIcon color="#64748B" size={12} />
            <Text style={[styles.browserUrlText, fBody('600')]} numberOfLines={1}>
              {url}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.browserBody}>
        <Text style={[styles.browserTitle, fBody('700')]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.browserSub, fBody('400')]}>{subtitle}</Text>
        ) : null}

        {noticeText ? (
          noticeRegionKey ? (
            <WrapRegion regionKey={noticeRegionKey} {...sharedProps}>
              <View style={[styles.browserNoticeBox, { borderWidth: 0 }]}>
                <Text style={[styles.browserNoticeText, fBody('600')]}>{noticeText}</Text>
              </View>
            </WrapRegion>
          ) : (
            <View style={styles.browserNoticeBox}>
              <Text style={[styles.browserNoticeText, fBody('600')]}>{noticeText}</Text>
            </View>
          )
        ) : null}

        {cameraGuideText ? (
          cameraRegionKey ? (
            <WrapRegion regionKey={cameraRegionKey} {...sharedProps}>
              <View style={styles.staticCameraGuide}>
                <View style={styles.staticCameraOval} />
                <Text style={[styles.staticCameraText, fBody('600')]}>{cameraGuideText}</Text>
              </View>
            </WrapRegion>
          ) : (
            <View style={styles.staticCameraGuide}>
              <View style={styles.staticCameraOval} />
              <Text style={[styles.staticCameraText, fBody('600')]}>{cameraGuideText}</Text>
            </View>
          )
        ) : null}

        <View style={styles.browserFieldsWrap}>
          {fields.map((fld, idx) => (
            <View key={idx} style={styles.browserFieldGroup}>
              <Text style={[styles.browserFieldLabel, fBody('600')]}>{fld.label}</Text>
              {fld.regionKey ? (
                <WrapRegion regionKey={fld.regionKey} {...sharedProps}>
                  <View style={styles.browserFieldMock}>
                    <Text style={[styles.browserFieldPlaceholder, fBody('400')]}>
                      {fld.placeholder}
                    </Text>
                  </View>
                </WrapRegion>
              ) : (
                <View style={styles.browserFieldMock}>
                  <Text style={[styles.browserFieldPlaceholder, fBody('400')]}>
                    {fld.placeholder}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.browserCtaBtn}>
          <Text style={[styles.browserCtaText, fBody('700')]}>{ctaLabel}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  avatarCircle: {
    width: 30,
    height: 30,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    color: COLORS.white,
    fontSize: 13,
  },
  chatHeaderName: {
    color: COLORS.white,
    fontSize: 13,
  },
  chatHeaderSub: {
    color: '#CBD5E1',
    fontSize: 10.5,
  },
  headerPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: RADII.sm,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  headerPillText: {
    color: COLORS.white,
    fontSize: 10,
  },
  chatBody: {
    padding: 12,
    gap: 9,
  },
  chatBubble: {
    borderRadius: 12,
    padding: 10,
    maxWidth: '94%',
    alignSelf: 'flex-start',
  },
  chatBubbleLight: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chatBubbleDark: {
    backgroundColor: '#383A40',
  },
  chatBubbleOut: {
    alignSelf: 'flex-end',
    backgroundColor: '#DBEAFE',
  },
  chatBubbleAccent: {
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  bubbleText: {
    fontSize: 12,
    lineHeight: 17.5,
  },
  bubbleTime: {
    fontSize: 10,
    color: '#64748B',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  embedBox: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 10,
    gap: 4,
  },
  embedBoxDanger: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
  },
  embedTitle: {
    fontSize: 12,
    color: '#18202C',
  },
  embedSub: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16,
  },
  embedLink: {
    fontSize: 11.5,
    color: '#1D4ED8',
    textDecorationLine: 'underline',
    marginTop: 2,
  },
  urlRowBar: {
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    padding: 4,
  },
  urlRowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  urlBang: {
    color: '#B91C1C',
    fontWeight: '800',
    fontSize: 12,
  },
  urlValue: {
    flex: 1,
    fontSize: 11,
    color: '#1E293B',
  },
  permCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 9,
  },
  permAppTag: {
    fontSize: 11,
  },
  permHeading: {
    fontSize: 14,
    lineHeight: 19,
  },
  permWarnLine: {
    fontSize: 11.5,
    lineHeight: 16.5,
  },
  qrAuthCard: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    gap: 6,
  },
  qrFrame: {
    backgroundColor: COLORS.white,
    padding: 6,
    borderRadius: 8,
  },
  qrCaptionText: {
    fontSize: 11.5,
    color: '#991B1B',
    textAlign: 'center',
  },
  permItemBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  permItemDanger: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  permBullet: {
    color: '#B91C1C',
    fontSize: 12,
  },
  permItemText: {
    flex: 1,
    fontSize: 11.5,
    lineHeight: 16,
    color: '#18202C',
  },
  fakeActionPill: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
    marginTop: 2,
  },
  fakeActionPillText: {
    color: COLORS.white,
    fontSize: 12,
  },
  noticeCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    gap: 4,
  },
  noticeDanger: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
  },
  noticeWarn: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
  },
  noticeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  noticeBadge: {
    fontSize: 10.5,
    textTransform: 'uppercase',
  },
  noticeTitle: {
    fontSize: 12.5,
    color: '#18202C',
  },
  noticeBody: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: '#334155',
  },
  noticeMeta: {
    fontSize: 10.5,
    color: '#7F1D1D',
    marginTop: 2,
  },
  paySheetCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 11,
    gap: 7,
  },
  payHeaderTag: {
    fontSize: 12,
    color: '#0F172A',
  },
  payPartyLine: {
    fontSize: 11,
    color: '#475569',
  },
  lineItemsWrap: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 6,
    gap: 4,
  },
  lineItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  lineItemName: {
    flex: 1,
    fontSize: 11.5,
    color: '#334155',
  },
  lineItemVal: {
    flexShrink: 1,
    maxWidth: '52%',
    textAlign: 'right',
    fontSize: 11.5,
    color: '#0F172A',
  },
  billTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 38,
    paddingVertical: 4,
    borderTopColor: '#CBD5E1',
    paddingTop: 7,
    marginTop: 2,
  },
  billTotalLabel: {
    fontSize: 12.5,
    color: '#18202C',
  },
  billTotalAmount: {
    fontSize: 15,
    color: '#B91C1C',
  },
  payFootnote: {
    fontSize: 10.5,
    color: '#64748B',
    lineHeight: 14.5,
  },
  payActionBox: {
    backgroundColor: '#C2410C',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  payActionText: {
    color: COLORS.white,
    fontSize: 12,
  },
  ideShell: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 10,
    gap: 8,
  },
  ideTopBar: {
    gap: 6,
  },
  ideRepoName: {
    color: '#F8FAFC',
    fontSize: 12,
  },
  ideTabsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  ideTabChip: {
    backgroundColor: '#1E293B',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: '#334155',
  },
  ideTabText: {
    color: '#CBD5E1',
    fontSize: 10.5,
  },
  ideFilesCol: {
    gap: 8,
  },
  codeBlockBox: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 8,
    gap: 3,
  },
  codeFileLabel: {
    color: '#93C5FD',
    fontSize: 10.5,
    marginBottom: 2,
  },
  codeLineRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  codeLineFlagged: {
    backgroundColor: 'rgba(185, 28, 28, 0.28)',
  },
  codeLineNum: {
    width: 14,
    color: '#64748B',
    fontSize: 10.5,
    fontFamily: MONO_CODE_FONT,
  },
  codeLineText: {
    flex: 1,
    color: '#E2E8F0',
    fontSize: 10.5,
    lineHeight: 15,
    fontFamily: MONO_CODE_FONT,
  },
  ideFooterNote: {
    color: '#FCD34D',
    fontSize: 11,
    lineHeight: 15.5,
  },
  mailHeader: {
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    padding: 11,
    gap: 4,
  },
  mailProviderTag: {
    fontSize: 10.5,
    color: '#1D4ED8',
  },
  mailSubject: {
    fontSize: 13.5,
    color: '#0F172A',
    lineHeight: 18,
  },
  mailSenderRow: {
    marginTop: 2,
  },
  mailSenderText: {
    fontSize: 11,
    color: '#475569',
  },
  mailBody: {
    padding: 12,
    gap: 8,
  },
  mailBadgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  mailClaimBadge: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  mailClaimBadgeText: {
    fontSize: 10.5,
    color: '#92400E',
  },
  mailBodyCopy: {
    fontSize: 12,
    lineHeight: 17.5,
    color: '#1E293B',
  },
  mailCtaBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 4,
  },
  mailCtaText: {
    color: COLORS.white,
    fontSize: 11.5,
  },
  installBg: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    padding: 12,
  },
  installCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 12,
    gap: 8,
  },
  installHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  installWarnTitle: {
    fontSize: 11.5,
    color: '#B91C1C',
    flex: 1,
  },
  installAppName: {
    fontSize: 13.5,
    color: '#0F172A',
  },
  installSourceNote: {
    fontSize: 11,
    color: '#475569',
  },
  installPermsBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: 8,
    padding: 9,
    gap: 4,
  },
  installPermsHead: {
    fontSize: 11.5,
    color: '#991B1B',
  },
  installPermItem: {
    fontSize: 11,
    color: '#1E293B',
    lineHeight: 16,
  },
  installBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  installCancelText: {
    fontSize: 11.5,
    color: '#475569',
  },
  installActionBtn: {
    backgroundColor: '#B91C1C',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  installActionText: {
    color: COLORS.white,
    fontSize: 11.5,
  },
  browserAddressWrap: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  browserUrlPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  browserUrlText: {
    fontSize: 11,
    color: '#0F172A',
    flex: 1,
  },
  browserBody: {
    padding: 12,
    gap: 8,
  },
  browserTitle: {
    fontSize: 14,
    color: '#0F172A',
  },
  browserSub: {
    fontSize: 11.5,
    color: '#475569',
    lineHeight: 16,
  },
  browserNoticeBox: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 8,
    padding: 8,
  },
  browserNoticeText: {
    fontSize: 11.5,
    color: '#92400E',
    lineHeight: 16,
  },
  staticCameraGuide: {
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    gap: 6,
  },
  staticCameraOval: {
    width: 44,
    height: 54,
    borderRadius: 22,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#94A3B8',
  },
  staticCameraText: {
    fontSize: 11,
    color: '#E2E8F0',
    textAlign: 'center',
  },
  browserFieldsWrap: {
    gap: 7,
  },
  browserFieldGroup: {
    gap: 3,
  },
  browserFieldLabel: {
    fontSize: 11,
    color: '#334155',
  },
  browserFieldMock: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  browserFieldPlaceholder: {
    fontSize: 11.5,
    color: '#64748B',
  },
  browserCtaBtn: {
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  browserCtaText: {
    color: COLORS.white,
    fontSize: 12,
  },
});
