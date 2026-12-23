import type { GlobalConfig, Field } from "payload";

const owner: NonNullable<GlobalConfig["access"]>["update"] = ({
  req: { user },
}) => user?.collection === "admins" && user.role === "Super Admin";
const text = (name: string, maxLength = 120): Field => ({
  type: "text",
  name,
  maxLength,
});
const flag = (name: string, defaultValue = false): Field => ({
  type: "checkbox",
  name,
  defaultValue,
});
const choice = (name: string, options: string[]): Field => ({
  type: "select",
  name,
  options,
  defaultValue: options[0],
});

export const siteGlobal: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  access: { read: () => true, update: owner },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Brand",
          fields: [
            text("siteName", 32),
            { type: "upload", name: "logo", relationTo: "media" },
            choice("accent", ["Signature orange", "Electric orange"]),
            choice("headingFont", ["Space Grotesk", "Inter"]),
            choice("initialTheme", ["dark", "light"]),
            choice("locale", ["en", "en-GB", "en-US"]),
            {
              type: "text",
              name: "publicOrigin",
              admin: {
                description:
                  "HTTPS origin for public metadata. Does not change DNS or authentication.",
              },
              validate: (value: string | null | undefined) => {
                if (!value) return true;
                try {
                  const u = new URL(value);
                  if (u.protocol === "https:" && u.origin === value)
                    return true;
                } catch {}
                return "Use an HTTPS origin without a trailing slash.";
              },
            },
          ],
        },
        {
          label: "Navigation",
          fields: [
            text("eyebrow", 54),
            text("ctaLabel", 20),
            choice("ctaPath", [
              "/start-project",
              "/contact",
              "/book-meeting",
              "/labs",
            ]),
            flag("showInsights", true),
            text("footerNote"),
            text("announcement", 160),
          ],
        },
        {
          label: "Contact and legal",
          fields: [
            { name: "publicEmail", type: "email" },
            {
              name: "whatsapp",
              type: "text",
              validate: (value: string | null | undefined) =>
                !value ||
                /^[1-9]\d{6,14}$/.test(value) ||
                "Enter country code and digits only.",
            },
            {
              name: "socialURL",
              type: "text",
              validate: (v: string | null | undefined) =>
                !v ||
                /^https:\/\/[\w.-]+(?:\/[^\s]*)?$/.test(v) ||
                "Enter an HTTPS link.",
            },
            text("legalName"),
            text("legalNotice", 300),
          ],
        },
        {
          label: "Search",
          fields: [
            text("seoTitle", 75),
            text("seoDescription", 180),
            flag("noIndex"),
          ],
        },
        {
          label: "Features",
          fields: [
            flag("enableAssistant", true),
            flag("enableBoard", true),
            flag("enableMarquee", true),
            flag("maintenance"),
            text("maintenanceMessage", 180),
          ],
        },
      ],
    },
  ],
};
export const operationsGlobal: GlobalConfig = {
  slug: "site-operations",
  label: "Site operations",
  access: { read: owner, update: owner },
  admin: {
    description:
      "Planning settings only. No emails or tracking are enabled. Never store credentials here.",
  },
  fields: [
    { name: "notificationInbox", type: "email" },
    flag("notifyOnLead"),
    flag("notifyOnApplication"),
    choice("analyticsPlan", ["Disabled", "Pending consent review"]),
  ],
};
