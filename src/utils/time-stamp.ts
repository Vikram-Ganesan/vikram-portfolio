export const DateFormat = {
  DD_MM: 1,
  DD_MM_YYYY: 2,
  MM_DD_YYYY: 3,
  YYYY_MM_DD: 4,
  DD_MMM_YYYY: 5,
  MMM_DD_YYYY: 6,
  DD_MMMM_YYYY: 7,
  MMMM_DD_YYYY: 8,
  YYYY: 9,
  MMM: 10,
  MMMM: 11,
  DD: 12,
  MM: 13,
  HH_MM: 14,
  HH_MM_SS: 15,
  HH_MM_AMPM: 16,
  ISO: 17,
  TIMESTAMP: 18,
} as const;

export type DateFormat = (typeof DateFormat)[keyof typeof DateFormat];

const BROWSER_TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const EXPLICIT_TIME_ZONE_PATTERN = /(?:Z|[+-]\d{2}:\d{2})$/i;

function getDate(isoDate: string | null): Date {
  const date = isoDate ? new Date(isoDate) : new Date();
  const isDateOnly = isoDate !== null && DATE_ONLY_PATTERN.test(isoDate);

  if (isoDate && !isDateOnly && !EXPLICIT_TIME_ZONE_PATTERN.test(isoDate)) {
    throw new RangeError('Date-time input must include an explicit timezone.');
  }

  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Invalid date-time input: ${isoDate ?? 'current time'}.`);
  }

  return date;
}

function getDatePart(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string {
  const part = parts.find((item) => item.type === type);
  if (!part) {
    throw new RangeError(`Unable to format date part: ${type}.`);
  }
  return part.value;
}

export const formatDate = (
  format: DateFormat,
  isoDate: string | null,
  timeZone: string = BROWSER_TIME_ZONE,
): string => {
  const date = getDate(isoDate);

  if (format === DateFormat.ISO) {
    return date.toISOString();
  }

  if (format === DateFormat.TIMESTAMP) {
    return String(date.getTime());
  }

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const day = getDatePart(parts, 'day');
  const month = getDatePart(parts, 'month');
  const year = getDatePart(parts, 'year');

  const shortMonth = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone,
  }).format(date);
  const longMonth = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    timeZone,
  }).format(date);

  switch (format) {
    case DateFormat.DD_MM:
      return `${day}/${month}`;

    case DateFormat.DD_MM_YYYY:
      return `${day}/${month}/${year}`;

    case DateFormat.MM_DD_YYYY:
      return `${month}/${day}/${year}`;

    case DateFormat.YYYY_MM_DD:
      return `${year}-${month}-${day}`;

    case DateFormat.DD_MMM_YYYY:
      return `${day} ${shortMonth} ${year}`;

    case DateFormat.MMM_DD_YYYY:
      return `${shortMonth} ${day}, ${year}`;

    case DateFormat.DD_MMMM_YYYY:
      return `${day} ${longMonth} ${year}`;

    case DateFormat.MMMM_DD_YYYY:
      return `${longMonth} ${day}, ${year}`;

    case DateFormat.YYYY:
      return year;

    case DateFormat.MMM:
      return shortMonth;

    case DateFormat.MMMM:
      return longMonth;

    case DateFormat.DD:
      return day;

    case DateFormat.MM:
      return month;

    case DateFormat.HH_MM:
      return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone,
      }).format(date);

    case DateFormat.HH_MM_SS:
      return new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone,
      }).format(date);

    case DateFormat.HH_MM_AMPM:
      return new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone,
      }).format(date);

    default:
      throw new RangeError(`Unsupported date format: ${format}.`);
  }
};
