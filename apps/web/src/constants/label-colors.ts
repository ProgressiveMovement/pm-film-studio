const labelColors = [
  {
    value: "gray",
    label: "Stone",
    color: "var(--color-faint, var(--muted-foreground))",
  },
  { value: "dark-gray", label: "Slate", color: "var(--muted-foreground)" },
  { value: "purple", label: "Lavender", color: "var(--foreground)" },
  { value: "teal", label: "Sage", color: "var(--success)" },
  {
    value: "green",
    label: "Forest",
    color: "color-mix(in srgb, var(--success) 70%, var(--foreground))",
  },
  { value: "yellow", label: "Amber", color: "var(--warning)" },
  {
    value: "orange",
    label: "Terracotta",
    color: "color-mix(in srgb, var(--warning) 70%, var(--foreground))",
  },
  {
    value: "pink",
    label: "Rose",
    color: "color-mix(in srgb, var(--destructive) 70%, var(--foreground))",
  },
  { value: "red", label: "Crimson", color: "var(--destructive)" },
  {
    value: "blue",
    label: "Ocean",
    color:
      "color-mix(in srgb, var(--color-blue-600) 60%, var(--muted-foreground))",
  },
  {
    value: "sky",
    label: "Sky",
    color:
      "color-mix(in srgb, var(--color-sky-500) 60%, var(--muted-foreground))",
  },
  {
    value: "cyan",
    label: "Lagoon",
    color:
      "color-mix(in srgb, var(--color-cyan-600) 60%, var(--muted-foreground))",
  },
  {
    value: "fuchsia",
    label: "Orchid",
    color:
      "color-mix(in srgb, var(--color-fuchsia-600) 60%, var(--muted-foreground))",
  },
];

export default labelColors;
