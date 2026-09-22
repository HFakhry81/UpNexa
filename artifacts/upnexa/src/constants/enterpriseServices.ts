/**
 * Canonical enterprise services order.
 * Keep this sequence fixed. Append any new service at the end only.
 *
 * 1. الشبكات والبنية التحتية
 * 2. الأمن السيبراني
 * 3. التحول الرقمي
 * 4. المدن الذكية
 * 5. التدريب
 */
export const ENTERPRISE_SERVICES = [
  { slug: 'infrastructure', key: 'networks', iconName: 'Network' },
  { slug: 'cybersecurity', key: 'cybersecurity', iconName: 'ShieldCheck' },
  { slug: 'digital-transformation', key: 'digitalTransform', iconName: 'Workflow' },
  { slug: 'smart-cities', key: 'smartBuildings', iconName: 'Building2' },
  { slug: 'training', key: 'training', iconName: 'GraduationCap' },
] as const;

export type EnterpriseServiceKey = (typeof ENTERPRISE_SERVICES)[number]['key'];
export type EnterpriseServiceSlug = (typeof ENTERPRISE_SERVICES)[number]['slug'];
