import { useContext, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  Network,
  RotateCcw,
  Ruler,
  Search,
  Sigma,
  SquarePen,
  Star,
  Sun,
  Moon,
  Trash2,
  Menu,
  X,
  Zap,
} from "lucide-react";
import { clsx } from "clsx";
import { BiLogoCPlusPlus } from "react-icons/bi";
import { RiJavascriptLine } from "react-icons/ri";
import { TbBrandCss3, TbBrandHtml5, TbBrandReact, TbSql } from "react-icons/tb";
import type { IconType } from "react-icons";
import {
  CATEGORIES,
  FORMULAS,
  categoryLabel,
  formulaHaystack,
  getFormula,
  type CategoryId,
  type Formula,
  type FormulaInput,
} from "@/lib/formulas";
import { LANGUAGES, TOPICS, getLesson, isTopicId, lessonCount, type TopicId } from "@/lib/code";
import { SUBCATEGORIES, setLocale, subcategoryLabel, t, type Locale } from "@/lib/i18n";
import { LocaleContext } from "@/components/locale-context";
import {
  languageLessonCount,
  ProgrammingLesson,
  ProgrammingLibrary,
  programmingCount,
} from "@/components/ohjelmointi";
import { WorkspacePanel } from "@/components/workspace-panel";
import { createId, emptyFile, loadWorkspaces, saveWorkspaces, type WorkspaceFile } from "@/lib/workspace";

type FilterId = "kaikki" | "suosikit" | CategoryId;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "kaikki", label: "Kaikki" },
  { id: "suosikit", label: "Suosikit" },
  ...CATEGORIES,
];

type SectionId = "kaavasto" | "ohjelmointi";

function pathOf(): string {
  return window.location.pathname + window.location.search;
}

function languageTopics(lang: string, locale: Locale): { id: TopicId; label: string; count: number }[] {
  const language = LANGUAGES.find((item) => item.id === lang);
  if (!language) return [];
  return (Object.keys(TOPICS) as TopicId[])
    .map((id) => ({
      id,
      label: TOPICS[id][locale],
      count: language.lessons.filter((lesson) => lesson.topic === id).length,
    }))
    .filter((item) => item.count > 0);
}

function categorySubs(category: string): { id: string; count: number }[] {
  return SUBCATEGORIES.filter((item) => item.category === category)
    .map((item) => ({
      id: item.id,
      count: FORMULAS.filter((formula) => formula.subcategory === item.id).length,
    }))
    .filter((item) => item.count > 0);
}

function progListHash(lang: string, topic: string | null): string {
  if (!lang || lang === "kaikki") return "#prog";
  return topic ? `#prog/${lang}/${topic}` : `#prog/${lang}`;
}

function readLocation(): {
  section: SectionId;
  formulaId: string | null;
  lang: string;
  topic: string | null;
  lesson: string | null;
} {
  const raw = window.location.hash.replace(/^#/, "");
  if (raw === "prog" || raw.startsWith("prog/")) {
    const rest = raw.startsWith("prog/") ? raw.slice("prog/".length) : "";
    const [lang, lessonId] = rest.split("/");
    const languageOk = Boolean(lang && LANGUAGES.some((item) => item.id === lang));
    const topic = languageOk && lessonId && isTopicId(lessonId) ? lessonId : null;
    const key = languageOk && lessonId && !topic ? `${lang}/${lessonId}` : null;
    return {
      section: "ohjelmointi",
      formulaId: null,
      lang: languageOk ? lang : "kaikki",
      topic,
      lesson: key && getLesson(key) ? key : null,
    };
  }
  return {
    section: "kaavasto",
    formulaId: getFormula(raw) ? raw : null,
    lang: "kaikki",
    topic: null,
    lesson: null,
  };
}

function loadList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function LanguageGlyph({ id }: { id: string }) {
  const icons: Record<string, IconType> = {
    js: RiJavascriptLine,
    cpp: BiLogoCPlusPlus,
    sql: TbSql,
    html: TbBrandHtml5,
    css: TbBrandCss3,
    react: TbBrandReact,
  };
  const Icon = icons[id];
  if (!Icon) return <BookOpen className="size-4 shrink-0" aria-hidden="true" />;
  return <Icon className="size-4 shrink-0" aria-hidden="true" />;
}

function CategoryGlyph({ id }: { id: FilterId }) {
  const className = "size-4 shrink-0";
  if (id === "tieto") return <Cpu className={className} aria-hidden="true" />;
  if (id === "verkko") return <Network className={className} aria-hidden="true" />;
  if (id === "elektroniikka") return <Zap className={className} aria-hidden="true" />;
  if (id === "fysiikka") return <Atom className={className} aria-hidden="true" />;
  if (id === "matematiikka") return <Sigma className={className} aria-hidden="true" />;
  if (id === "suureet") return <Ruler className={className} aria-hidden="true" />;
  if (id === "suosikit") return <Star className={className} aria-hidden="true" />;
  return <BookOpen className={className} aria-hidden="true" />;
}

function FieldControl({
  input,
  value,
  onChange,
}: {
  input: FormulaInput;
  value: string;
  onChange: (value: string) => void;
}) {
  const locale = useContext(LocaleContext);
  const label = t(locale, input.label);
  const hint = input.hint ? t(locale, input.hint) : undefined;
  const unit = input.unit ? t(locale, input.unit) : undefined;
  const placeholder = input.placeholder ? t(locale, input.placeholder) : undefined;
  const inlineUnit = Boolean(unit && unit.length <= 8);
  const control =
    "w-full rounded-md border border-line bg-bg text-base text-ink";
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">
        {label}
        {!inlineUnit && unit ? <span className="font-normal text-muted"> ({unit})</span> : null}
      </span>
      {input.kind === "select" ? (
        <select className={clsx(control, "h-11 px-3")} value={value} onChange={(event) => onChange(event.target.value)}>
          {input.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {t(locale, option.label)}
            </option>
          ))}
        </select>
      ) : input.kind === "textarea" ? (
        <textarea
          className={clsx(control, "min-h-28 px-3 py-3")}
          value={value}
          placeholder={placeholder}
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <span className="relative">
          <input
            className={clsx(control, "h-11 px-3", inlineUnit && "pr-16")}
            value={value}
            inputMode={input.kind === "number" ? "decimal" : "text"}
            placeholder={placeholder}
            spellCheck={false}
            autoCapitalize="off"
            onChange={(event) => onChange(event.target.value)}
          />
          {inlineUnit ? (
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-mono text-sm text-muted">
              {unit}
            </span>
          ) : null}
        </span>
      )}
      {hint ? <span className="text-sm text-muted">{hint}</span> : null}
    </label>
  );
}

export function KaavastoApp() {
  const initial = typeof window === "undefined" ? null : readLocation();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterId>("kaikki");
  const [section, setSection] = useState<SectionId>(initial?.section ?? "kaavasto");
  const [progLang, setProgLang] = useState(initial?.lang ?? "kaikki");
  const [progTopic, setProgTopic] = useState<string | null>(initial?.topic ?? null);
  const [progLesson, setProgLesson] = useState<string | null>(initial?.lesson ?? null);
  const [subFilter, setSubFilter] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(initial?.formulaId ?? null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, Record<string, string>>>({});
  const [copied, setCopied] = useState(false);
  const [locale, setUiLocale] = useState<Locale>("fi");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("kaavasto:theme");
    const next =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.classList.toggle("dark", next === "dark");
    return next;
  });
  const [wsFile, setWsFile] = useState<WorkspaceFile>(() => loadWorkspaces());
  const [wsOpen, setWsOpen] = useState(false);
  const [catalogHidden, setCatalogHidden] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [navDocked, setNavDocked] = useState(false);
  const [clearAsk, setClearAsk] = useState(false);
  const [wsReady, setWsReady] = useState(false);
  setLocale(locale);

  useEffect(() => {
    setFavorites(loadList("kaavasto:favorites"));
    setRecent(loadList("kaavasto:recent"));
    const stored = localStorage.getItem("kaavasto:locale");
    if (stored === "en" || stored === "fi") setUiLocale(stored);
    const loc = readLocation();
    setSection(loc.section);
    setProgLang(loc.lang);
    setProgTopic(loc.topic);
    setProgLesson(loc.lesson);
    setActiveId(loc.formulaId);
    setReady(true);
    setWsFile(loadWorkspaces());
    setWsReady(true);
    function onHash() {
      const next = readLocation();
      setSection(next.section);
      setProgLang(next.lang);
      setProgTopic(next.topic);
      setProgLesson(next.lesson);
      setActiveId(next.formulaId);
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("kaavasto:favorites", JSON.stringify(favorites));
  }, [favorites, ready]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("kaavasto:recent", JSON.stringify(recent));
  }, [recent, ready]);

  useEffect(() => {
    if (!wsReady) return;
    saveWorkspaces(wsFile);
  }, [wsFile, wsReady]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");
      if (event.key === "/" && !typing) {
        event.preventDefault();
        document.getElementById("kaavasto-search")?.focus();
      }
      if (event.key === "Escape") {
        if (navOpen) {
          setNavOpen(false);
          return;
        }
        if (activeId) {
          setActiveId(null);
          window.history.replaceState(null, "", pathOf());
        } else if (progLesson) {
          setProgLesson(null);
          window.history.replaceState(null, "", `${pathOf()}${progListHash(progLang, progTopic)}`);
        } else if (!typing) {
          setQuery("");
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, progLesson, progLang, progTopic, navOpen]);

  const visible = useMemo(() => {
    const words = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .split(/\s+/)
      .filter(Boolean);
    return FORMULAS.filter((formula) => {
      if (filter === "suosikit" && !favorites.includes(formula.id)) return false;
      if (filter !== "kaikki" && filter !== "suosikit" && formula.category !== filter) return false;
      if (subFilter && formula.subcategory !== subFilter) return false;
      if (words.length === 0) return true;
      const hay = formulaHaystack(formula);
      return words.every((word) => hay.includes(word));
    });
  }, [query, filter, subFilter, favorites]);

  const formula = activeId ? getFormula(activeId) : undefined;

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("kaavasto:locale", locale);
    document.documentElement.lang = locale;
  }, [locale, ready]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#121311" : "#f3f1ec");
    if (!ready) return;
    localStorage.setItem("kaavasto:theme", theme);
  }, [theme, ready]);

  useEffect(() => {
    if (!clearAsk) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setClearAsk(false);
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => document.getElementById("clear-cancel")?.focus(), 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [clearAsk]);

  function clearStorage() {
    const keys: string[] = [];
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith("kaavasto:")) keys.push(key);
    }
    for (const key of keys) localStorage.removeItem(key);
    setFavorites([]);
    setRecent([]);
    setDrafts({});
    setUiLocale("fi");
    setTheme("light");
    setWsFile(emptyFile());
  }

  function addWorkspaceBlock(block: WorkspaceFile["workspaces"][number]["blocks"][number]) {
    setWsFile((current) => ({
      ...current,
      workspaces: current.workspaces.map((item) => (item.id === current.activeId ? { ...item, blocks: [...item.blocks, block] } : item)),
    }));
    if (window.matchMedia("(min-width: 1024px)").matches) setWsOpen(true);
    window.setTimeout(() => document.getElementById(`ws-block-${block.id}`)?.scrollIntoView({ block: "nearest" }), 40);
  }

  function addFormulaToWorkspace(id: string) {
    const picked = getFormula(id);
    if (!picked) return;
    const values = { ...picked.seed };
    for (const field of picked.fields(values)) {
      if (field.kind !== "select") values[field.id] = "";
    }
    addWorkspaceBlock({ id: createId(), kind: "formula", formulaId: id, values, exports: [] });
  }

  function openFormulaWith(id: string, values: Record<string, string> | null) {
    if (!getFormula(id)) return;
    if (values) setDrafts((prev) => ({ ...prev, [id]: { ...values } }));
    setSection("kaavasto");
    setActiveId(id);
    setCopied(false);
    setRecent((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 8));
    window.history.replaceState(null, "", `${pathOf()}#${id}`);
    if (window.matchMedia("(max-width: 1023px)").matches) setWsOpen(false);
    window.scrollTo(0, 0);
  }

  function openFormula(id: string) {
    openFormulaWith(id, null);
  }

  function closeFormula() {
    setActiveId(null);
    window.history.replaceState(null, "", pathOf());
  }

  function showSection(next: SectionId) {
    setSection(next);
    setQuery("");
    if (next === "kaavasto") {
      setActiveId(null);
      window.history.replaceState(null, "", pathOf());
    } else {
      setProgLang("kaikki");
      setProgTopic(null);
      setProgLesson(null);
      window.history.replaceState(null, "", `${pathOf()}#prog`);
    }
    window.scrollTo(0, 0);
  }

  function selectFilter(id: FilterId) {
    setFilter(id);
    setSubFilter(null);
    if (id === "kaikki" || id === "suosikit") setNavOpen(false);
  }

  function selectSubFilter(id: string) {
    setSubFilter((current) => (current === id ? null : id));
    setNavOpen(false);
  }

  function selectProgLang(id: string) {
    setProgLang(id);
    setProgTopic(null);
    setProgLesson(null);
    window.history.replaceState(null, "", `${pathOf()}${progListHash(id, null)}`);
    if (id === "kaikki") setNavOpen(false);
  }

  function selectProgTopic(id: string) {
    const next = progTopic === id ? null : id;
    setProgTopic(next);
    setProgLesson(null);
    window.history.replaceState(null, "", `${pathOf()}${progListHash(progLang, next)}`);
    window.scrollTo(0, 0);
    setNavOpen(false);
  }

  function openLesson(key: string) {
    if (!getLesson(key)) return;
    const lang = key.slice(0, key.indexOf("/"));
    setSection("ohjelmointi");
    setProgLang(lang);
    setProgLesson(key);
    window.history.replaceState(null, "", `${pathOf()}#prog/${key}`);
    window.scrollTo(0, 0);
  }

  function closeLesson() {
    setProgLesson(null);
    window.history.replaceState(null, "", `${pathOf()}${progListHash(progLang, progTopic)}`);
    window.scrollTo(0, 0);
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function valuesOf(item: Formula): Record<string, string> {
    return drafts[item.id] ?? item.seed;
  }

  function updateField(item: Formula, id: string, value: string) {
    setDrafts((prev) => ({
      ...prev,
      [item.id]: { ...(prev[item.id] ?? item.seed), [id]: value },
    }));
  }

  async function copyResult(item: Formula) {
    const result = item.compute(valuesOf(item));
    if (result.status !== "ok") return;
    const text = [
      t(locale, item.name),
      item.expression,
      ...result.rows.map((line) => `${t(locale, line.label)}: ${t(locale, line.value)}${line.unit ? ` ${t(locale, line.unit)}` : ""}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const programming = section === "ohjelmointi";
  const showWorkspace = wsOpen && !programming;
  const hideCatalog = showWorkspace && catalogHidden;
  const navLabel = programming
    ? progLang === "kaikki"
      ? t(locale, "Kaikki")
      : [LANGUAGES.find((item) => item.id === progLang)?.name, progTopic ? languageTopics(progLang, locale).find((item) => item.id === progTopic)?.label : ""]
          .filter(Boolean)
          .join(" · ")
    : [t(locale, FILTERS.find((item) => item.id === filter)?.label ?? "Kaikki"), subFilter ? subcategoryLabel(subFilter, locale) : ""]
        .filter(Boolean)
        .join(" · ");

  useEffect(() => {
    const query = window.matchMedia(showWorkspace ? "(min-width: 1280px)" : "(min-width: 1024px)");
    const apply = () => {
      const fits = query.matches;
      setNavDocked(fits);
      if (fits) setNavOpen(false);
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, [showWorkspace]);
  const progVisible = programmingCount(progLang, query, progTopic);
  const countLabel = programming
    ? progVisible === lessonCount()
      ? locale === "fi"
        ? `${lessonCount()} esimerkkiä`
        : `${lessonCount()} examples`
      : `${progVisible} / ${lessonCount()}`
    : visible.length === FORMULAS.length
      ? locale === "fi"
        ? `${FORMULAS.length} kaavaa`
        : `${FORMULAS.length} formulas`
      : `${visible.length} / ${FORMULAS.length}`;

  return (
    <LocaleContext.Provider value={locale}>
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-paper">
        <div className={clsx("mx-auto w-full min-w-0 px-4 lg:px-8", showWorkspace ? "max-w-screen-2xl" : "max-w-6xl")}>
          <div className="flex h-14 items-center gap-3">
            <span className="brand-mark grid size-9 shrink-0 place-items-center rounded-md text-lg leading-none">ƒ</span>
            <h1 className="truncate text-xl leading-none">Kaavasto</h1>
            <div className="ml-3 hidden items-center gap-1 md:flex" role="tablist" aria-label={t(locale, "Osio")}>
              <button
                type="button"
                role="tab"
                aria-selected={!programming}
                onClick={() => showSection("kaavasto")}
                className={clsx(
                  "flex h-14 items-center gap-2 border-b-2 px-3 text-sm font-medium",
                  !programming ? "border-primary text-ink" : "border-transparent text-muted",
                )}
              >
                <BookOpen className="size-4" aria-hidden="true" />
                {t(locale, "Kaavasto")}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={programming}
                onClick={() => showSection("ohjelmointi")}
                className={clsx(
                  "flex h-14 items-center gap-2 border-b-2 px-3 text-sm font-medium",
                  programming ? "border-primary text-ink" : "border-transparent text-muted",
                )}
              >
                <Code2 className="size-4" aria-hidden="true" />
                {t(locale, "Ohjelmointi")}
              </button>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              {programming ? null : (
                <button
                  type="button"
                  aria-pressed={wsOpen}
                  onClick={() => setWsOpen((open) => !open)}
                  className={clsx(
                    "hidden h-10 items-center gap-2 rounded-md border px-3 text-sm font-medium lg:flex",
                    wsOpen ? "border-primary bg-primary-soft text-ink" : "border-line bg-paper text-ink",
                  )}
                >
                  <SquarePen className="size-4" aria-hidden="true" />
                  {t(locale, "Oma työtila")}
                </button>
              )}
              <button
                type="button"
                onClick={() => setClearAsk(true)}
                aria-label={t(locale, "Tyhjennä tallennus")}
                className="hidden size-10 place-items-center rounded-md border border-line text-muted lg:grid"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
              <div className="flex rounded-md border border-line bg-bg p-0.5" role="group" aria-label={t(locale, "Kieli")}>
                {(["fi", "en"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={locale === code}
                    onClick={() => setUiLocale(code)}
                    className={clsx(
                      "h-9 rounded px-2.5 font-mono text-sm",
                      locale === code ? "bg-paper text-ink" : "text-muted",
                    )}
                  >
                    {code.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="flex rounded-md border border-line bg-bg p-0.5" role="group" aria-label={t(locale, "Teema")}>
                <button
                  type="button"
                  aria-pressed={theme === "light"}
                  aria-label={t(locale, "Vaalea")}
                  onClick={() => setTheme("light")}
                  className={clsx("grid size-9 place-items-center rounded", theme === "light" ? "bg-paper text-ink" : "text-muted")}
                >
                  <Sun className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={theme === "dark"}
                  aria-label={t(locale, "Tumma")}
                  onClick={() => setTheme("dark")}
                  className={clsx("grid size-9 place-items-center rounded", theme === "dark" ? "bg-paper text-ink" : "text-muted")}
                >
                  <Moon className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pb-3 md:hidden" role="tablist" aria-label={t(locale, "Osio")}>
            <button
              type="button"
              role="tab"
              aria-selected={!programming}
              onClick={() => showSection("kaavasto")}
              className={clsx(
                "flex h-11 items-center justify-center gap-2 rounded-md border text-sm font-medium",
                !programming ? "border-primary bg-primary-soft text-ink" : "border-line bg-paper text-muted",
              )}
            >
              <BookOpen className="size-4" aria-hidden="true" />
              {t(locale, "Kaavasto")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={programming}
              onClick={() => showSection("ohjelmointi")}
              className={clsx(
                "flex h-11 items-center justify-center gap-2 rounded-md border text-sm font-medium",
                programming ? "border-primary bg-primary-soft text-ink" : "border-line bg-paper text-muted",
              )}
            >
              <Code2 className="size-4" aria-hidden="true" />
              {t(locale, "Ohjelmointi")}
            </button>
          </div>
          <div className="flex items-center gap-2 pb-3 lg:hidden">
            {programming ? null : (
              <button
                type="button"
                aria-pressed={wsOpen}
                onClick={() => setWsOpen((open) => !open)}
                className={clsx(
                  "flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-md border px-2 text-sm font-medium",
                  wsOpen ? "border-primary bg-primary-soft text-ink" : "border-line bg-paper text-ink",
                )}
              >
                <SquarePen className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{t(locale, "Oma työtila")}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setClearAsk(true)}
              aria-label={t(locale, "Tyhjennä tallennus")}
              className="grid size-11 shrink-0 place-items-center rounded-md border border-line bg-paper text-muted"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex items-center gap-3 pb-3">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">{programming ? t(locale, "Hae esimerkkejä") : t(locale, "Hae kaavoja")}</span>
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                id="kaavasto-search"
                className="h-11 w-full min-w-0 rounded-md border border-line bg-bg pr-4 pl-10 text-base text-ink"
                placeholder={
                  programming
                    ? t(locale, "Hae: silmukka, lista, osoitin…")
                    : t(locale, "Hae: newton, tsiolkovski, aliverkko, epävarmuus…")
                }
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <p className="hidden shrink-0 font-mono text-xs text-muted tabular-nums sm:block">{countLabel}</p>
          </div>
        </div>
      </header>
      {clearAsk ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4" role="dialog" aria-modal="true" aria-labelledby="clear-storage-title">
          <div className="w-full max-w-sm rounded-xl border border-line bg-paper p-6">
            <h2 id="clear-storage-title" className="text-2xl">{t(locale, "Haluatko poistaa tallennetut tiedot?")}</h2>
            <p className="mt-2 text-sm text-pretty text-muted">{t(locale, "Suosikit, kieli ja työtilat poistuvat tästä selaimesta.")}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" id="clear-cancel" onClick={() => setClearAsk(false)} className="h-11 rounded-md border border-line bg-paper px-3 text-sm">
                {t(locale, "Peruuta")}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearStorage();
                  setClearAsk(false);
                }}
                className="h-11 rounded-md bg-primary-fill px-3 text-sm font-medium text-on-primary"
              >
                {t(locale, "Poista")}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className={clsx("mx-auto flex w-full min-w-0 flex-col gap-6 px-4 py-6 lg:flex-row lg:px-8", showWorkspace ? "max-w-screen-2xl" : "max-w-6xl")}>
        {navOpen && !navDocked ? (
          <button type="button" className="fixed inset-0 z-40 bg-ink/40" aria-label={locale === "fi" ? "Sulje valikko" : "Close menu"} onClick={() => setNavOpen(false)} />
        ) : null}
        <nav
          className={clsx(
            hideCatalog && "hidden",
            navDocked && !hideCatalog && "w-60 shrink-0",
            !navDocked && "fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-line bg-paper p-4 shadow-sm",
            !navDocked && !navOpen && "hidden",
          )}
          aria-label={programming ? t(locale, "Kielet") : t(locale, "Aihealueet")}
        >
          {!navDocked ? (
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">{programming ? t(locale, "Kielet") : t(locale, "Aihealueet")}</p>
              <button type="button" onClick={() => setNavOpen(false)} className="grid size-11 place-items-center rounded-md border border-line" aria-label={locale === "fi" ? "Sulje" : "Close"}>
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
          <ul className={clsx("flex flex-col gap-0.5", navDocked && "sticky top-32 max-h-[calc(100dvh-9rem)] overflow-y-auto pr-1")}>
            {programming
              ? [{ id: "kaikki", label: "Kaikki", short: "", count: lessonCount() }, ...LANGUAGES.map((language) => ({
                  id: language.id,
                  label: language.name,
                  short: language.short,
                  count: languageLessonCount(language.id),
                }))].map((item) => {
                  const selected = progLang === item.id;
                  const topics = selected && item.id !== "kaikki" ? languageTopics(item.id, locale) : [];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectProgLang(item.id)}
                        className={clsx(
                          "flex h-11 w-full items-center gap-2 rounded-md border-l-2 px-3 text-left text-sm",
                          selected ? "border-primary bg-primary-soft font-medium text-ink" : "border-transparent text-ink hover:bg-paper",
                        )}
                      >
                        {item.id === "kaikki" ? (
                          <BookOpen className={clsx("size-4 shrink-0", selected ? "text-ink-soft" : "text-muted")} aria-hidden="true" />
                        ) : (
                          <LanguageGlyph id={item.id} />
                        )}
                        <span className="flex-1">{item.id === "kaikki" ? t(locale, item.label) : item.label}</span>
                        <span className="font-mono text-xs tabular-nums text-muted">{item.count}</span>
                      </button>
                      {topics.length > 0 ? (
                        <ul className="mt-1 mb-2 ml-5 flex flex-col gap-0.5 border-l border-line pl-2">
                          {topics.map((topic) => {
                            const topicOn = progTopic === topic.id;
                            return (
                              <li key={topic.id}>
                                <button
                                  type="button"
                                  aria-pressed={topicOn}
                                  onClick={() => selectProgTopic(topic.id)}
                                  className={clsx(
                                    "flex h-10 w-full items-center gap-2 rounded-md px-2 text-left text-sm",
                                    topicOn ? "bg-primary-soft font-medium text-ink" : "text-muted hover:bg-paper hover:text-ink",
                                  )}
                                >
                                  <span className="flex-1">{topic.label}</span>
                                  <span className="font-mono text-xs tabular-nums">{topic.count}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                })
              : FILTERS.map((item) => {
                  const count =
                    item.id === "kaikki"
                      ? FORMULAS.length
                      : item.id === "suosikit"
                        ? favorites.length
                        : FORMULAS.filter((entry) => entry.category === item.id).length;
                  const selected = filter === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => selectFilter(item.id)}
                        className={clsx(
                          "flex h-11 w-full items-center gap-2 rounded-md border-l-2 px-3 text-left text-sm",
                          selected ? "border-primary bg-primary-soft font-medium text-ink" : "border-transparent text-ink hover:bg-paper",
                        )}
                      >
                        <CategoryGlyph id={item.id} />
                        <span className="flex-1">{t(locale, item.label)}</span>
                        <span className="font-mono text-xs tabular-nums text-muted">{count}</span>
                      </button>
                      {selected && item.id !== "kaikki" && item.id !== "suosikit" ? (
                        <ul className="mt-1 mb-2 ml-5 flex flex-col gap-0.5 border-l border-line pl-2">
                          {categorySubs(item.id).map((sub) => {
                            const subOn = subFilter === sub.id;
                            return (
                              <li key={sub.id}>
                                <button
                                  type="button"
                                  aria-pressed={subOn}
                                  onClick={() => selectSubFilter(sub.id)}
                                  className={clsx(
                                    "flex h-10 w-full items-center gap-2 rounded-md px-2 text-left text-sm",
                                    subOn ? "bg-primary-soft font-medium text-ink" : "text-muted hover:bg-paper hover:text-ink",
                                  )}
                                >
                                  <span className="flex-1">{subcategoryLabel(sub.id, locale)}</span>
                                  <span className="font-mono text-xs tabular-nums">{sub.count}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
          </ul>
        </nav>

        <main className={clsx("w-full min-w-0 flex-1", showWorkspace && "hidden w-full lg:block lg:w-96 lg:flex-none", hideCatalog && "lg:hidden")}>
          {!navDocked && !hideCatalog ? (
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="mb-4 flex h-11 w-full items-center gap-2 rounded-md border border-line bg-paper px-3 text-sm"
            >
              <Menu className="size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate text-left">{navLabel}</span>
            </button>
          ) : null}

          {programming ? (
            progLesson ? (
              <ProgrammingLesson lessonKey={progLesson} onBack={closeLesson} onOpen={openLesson} />
            ) : (
              <ProgrammingLibrary query={query} langId={progLang} topicId={progTopic} onOpen={openLesson} />
            )
          ) : formula ? (
            <Worksheet
              formula={formula}
              favorite={favorites.includes(formula.id)}
              copied={copied}
              onBack={closeFormula}
              onToggleFavorite={() => toggleFavorite(formula.id)}
              onChange={(id, value) => updateField(formula, id, value)}
              onReset={() =>
                setDrafts((prev) => ({
                  ...prev,
                  [formula.id]: { ...formula.seed },
                }))
              }
              onCopy={() => void copyResult(formula)}
              onAddReference={() =>
                addWorkspaceBlock({ id: createId(), kind: "reference", formulaId: formula.id })
              }
              onSaveCalculation={() =>
                addWorkspaceBlock({
                  id: createId(),
                  kind: "formula",
                  formulaId: formula.id,
                  values: { ...valuesOf(formula) },
                  exports: [],
                })
              }
              values={valuesOf(formula)}
            />
          ) : (
            <Library
              formulas={visible}
              favorites={favorites}
              recent={recent}
              showRecent={query.trim() === "" && filter === "kaikki"}
              onOpen={(id) => (wsOpen ? addFormulaToWorkspace(id) : openFormula(id))}
              onToggleFavorite={toggleFavorite}
              onClear={() => setQuery("")}
              query={query}
            />
          )}
        </main>
        {showWorkspace ? (
          <WorkspacePanel
            file={wsFile}
            onFile={setWsFile}
            onClose={() => setWsOpen(false)}
            onOpenFormula={openFormulaWith}
            catalogHidden={hideCatalog}
            onToggleCatalog={() => setCatalogHidden((hidden) => !hidden)}
          />
        ) : null}
      </div>

      <footer className={clsx("relative mx-auto mt-auto w-full min-w-0 border-t border-line px-4 py-6 text-sm text-muted lg:px-8", showWorkspace ? "max-w-screen-2xl" : "max-w-6xl")}>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="max-w-3xl">
            {programming
              ? t(locale, "Esimerkit ovat tiiviitä muistilistoja. Kielen oma dokumentaatio on virallinen lähde. Haku avautuu näppäimellä /.")
              : t(locale, "Laskurit ovat tarkastus- ja opiskelukäyttöön. Kriittinen mitoitus tarkistetaan alkuperäislähteestä. Haku avautuu näppäimellä /.")}
          </p>
          <UpdatedStamp locale={locale} />
        </div>
        <UpdateLog locale={locale} />
      </footer>
    </div>
    </LocaleContext.Provider>
  );
}

const UPDATES: { fi: string; en: string }[] = [
  { fi: "Yhtälö näyttää välivaiheet.", en: "Equations show the working." },
  { fi: "Otsikon vieressä näkyy, milloin sivua on muokattu.", en: "The title shows when the page was updated." },
  { fi: "Tumma teema. Ohjelmoinnin koodi pysyy tummana.", en: "Dark theme. Programming code stays dark." },
  { fi: "Tallennuksen voi tyhjentää yläpalkista.", en: "Saved data can be cleared from the header." },
  { fi: "Työtilan voi viedä ja tuoda.", en: "A workspace can be exported and imported." },
  { fi: "Oma työtila laskuille, muistiinpanoille ja kaavoille.", en: "A workspace for calculations, notes and formulas." },
];

function UpdateLog({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const title = locale === "fi" ? "Päivitykset" : "Updates";
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="mt-4">
      {open ? (
        <section className="mb-3 max-w-xl text-sm leading-relaxed text-muted" aria-label={title}>
          <ol className="flex flex-col gap-1">
            {UPDATES.map((item) => (
              <li key={item.fi}>{locale === "en" ? item.en : item.fi}</li>
            ))}
          </ol>
        </section>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="text-sm text-muted underline decoration-line underline-offset-4"
      >
        {title}
      </button>
    </div>
  );
}

function UpdatedStamp({ locale }: { locale: Locale }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="text-xs font-normal text-muted">{updatedAgo(locale, __APP_UPDATED__, now)}</span>;
}

function updatedAgo(locale: Locale, iso: string, now: number): string {
  const then = Date.parse(iso);
  const minutes = Number.isFinite(then) ? Math.max(0, Math.floor((now - then) / 60000)) : 0;
  if (locale === "en") {
    if (minutes < 1) return "Updated just now";
    if (minutes < 60) return `Updated ${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return hours === 1 ? "Updated 1 hour ago" : `Updated ${hours} hours ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return days === 1 ? "Updated 1 day ago" : `Updated ${days} days ago`;
    const months = Math.floor(days / 30);
    return months === 1 ? "Updated 1 month ago" : `Updated ${months} months ago`;
  }
  if (minutes < 1) return "Muokattu juuri nyt";
  if (minutes < 60) return `Muokattu ${minutes} min sitten`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Muokattu ${hours} h sitten`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `Muokattu ${days} pv sitten`;
  const months = Math.floor(days / 30);
  return `Muokattu ${months} kk sitten`;
}

function Library({
  formulas,
  favorites,
  recent,
  showRecent,
  onOpen,
  onToggleFavorite,
  onClear,
  query,
}: {
  formulas: Formula[];
  favorites: string[];
  recent: string[];
  showRecent: boolean;
  onOpen: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onClear: () => void;
  query: string;
}) {
  const locale = useContext(LocaleContext);
  const recentFormulas = recent.map((id) => getFormula(id)).filter((item): item is Formula => Boolean(item));
  if (formulas.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-paper px-6 py-16 text-center">
        <p className="text-lg font-semibold">{t(locale, "Ei kaavoja")}</p>
        <p className="mt-2 text-pretty text-muted">
          {query.trim()
            ? t(locale, "Haulla ei löytynyt mitään.").replace("{q}", query.trim())
            : t(locale, "Suosikeissa ei ole vielä kaavoja. Merkitse tähti kaavan kohdalle.")}
        </p>
        {query.trim() ? (
          <button type="button" onClick={onClear} className="mt-5 h-11 rounded-md bg-primary-fill px-4 text-sm font-medium text-on-primary">
            {t(locale, "Tyhjennä haku")}
          </button>
        ) : null}
      </div>
    );
  }

  const groups: { key: string; category: string; sub: string; items: Formula[] }[] = [];
  const groupByKey = new Map<string, (typeof groups)[number]>();
  for (const item of formulas) {
    const key = `${item.category}:${item.subcategory}`;
    let group = groupByKey.get(key);
    if (!group) {
      group = {
        key,
        category: t(locale, categoryLabel(item.category)),
        sub: subcategoryLabel(item.subcategory, locale),
        items: [],
      };
      groupByKey.set(key, group);
      groups.push(group);
    }
    group.items.push(item);
  }

  const sections = [];
  if (showRecent && recentFormulas.length > 0) {
    sections.push(
      <section key="recent">
        <h2 className="mb-3 text-sm font-medium text-muted">{t(locale, "Viimeksi käytetyt")}</h2>
        <div className="flex flex-wrap gap-2">
          {recentFormulas.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpen(item.id)}
              className="h-10 rounded-full border border-line bg-paper px-3 text-sm hover:border-primary"
            >
              {t(locale, item.name)}
            </button>
          ))}
        </div>
      </section>,
    );
  }
  for (const group of groups) {
    sections.push(
      <section key={group.key}>
        <h2 className="mb-3 flex items-baseline gap-2 text-sm">
          <span className="text-muted">{group.category}</span>
          <span className="text-control" aria-hidden="true">/</span>
          <span className="font-medium">{group.sub}</span>
        </h2>
        <ul className="overflow-hidden rounded-xl border border-line bg-paper">
          {group.items.map((item) => {
            const favorite = favorites.includes(item.id);
            const name = t(locale, item.name);
            return (
              <li key={item.id} className="relative border-b border-line last:border-b-0">
                <button
                  type="button"
                  aria-label={
                    favorite
                      ? t(locale, "Poista suosikeista: {name}").replace("{name}", name)
                      : t(locale, "Lisää suosikkeihin: {name}").replace("{name}", name)
                  }
                  aria-pressed={favorite}
                  onClick={() => onToggleFavorite(item.id)}
                  className="absolute top-1 right-1 z-10 grid size-11 place-items-center rounded-md"
                >
                  <Star className={favorite ? "size-4 fill-primary text-primary" : "size-4 text-muted"} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => onOpen(item.id)} className="flex w-full items-baseline gap-6 py-3.5 pr-14 pl-4 text-left hover:bg-bg">
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-snug">{name}</span>
                    <span className="mt-0.5 block text-sm text-pretty text-muted">{t(locale, item.blurb)}</span>
                  </span>
                  <span className="hidden max-w-[42%] shrink-0 text-right font-mono text-sm leading-snug break-words text-ink sm:block">{item.expression}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>,
    );
  }

  return <div className="flex flex-col gap-8">{sections}</div>;
}

function Worksheet({
  formula,
  values,
  favorite,
  copied,
  onBack,
  onToggleFavorite,
  onChange,
  onReset,
  onCopy,
  onAddReference,
  onSaveCalculation,
}: {
  formula: Formula;
  values: Record<string, string>;
  favorite: boolean;
  copied: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  onChange: (id: string, value: string) => void;
  onReset: () => void;
  onCopy: () => void;
  onAddReference: () => void;
  onSaveCalculation: () => void;
}) {
  const locale = useContext(LocaleContext);
  const fields = formula.fields(values);
  const result = formula.compute(values);
  const reference = Boolean(formula.tables?.length) && fields.length === 0;
  return (
    <article id="kaavasto-tyokalu" className={clsx("mx-auto flex w-full flex-col gap-5", reference ? "max-w-6xl" : "max-w-3xl")}>
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="flex h-11 items-center gap-2 rounded-md px-2 text-sm font-medium">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t(locale, "Kaikki kaavat")}
        </button>
        <button
          type="button"
          aria-pressed={favorite}
          aria-label={favorite ? t(locale, "Poista suosikeista") : t(locale, "Lisää suosikkeihin")}
          onClick={onToggleFavorite}
          className="grid size-11 place-items-center rounded-md border border-line bg-paper"
        >
          <Star className={favorite ? "size-5 fill-primary text-primary" : "size-5 text-muted"} aria-hidden="true" />
        </button>
      </div>

      <header className="flex flex-col gap-3">
        <p className="font-mono text-xs tracking-wide text-muted uppercase">
          {t(locale, categoryLabel(formula.category))}
          <span className="px-2" aria-hidden="true">
            /
          </span>
          {subcategoryLabel(formula.subcategory, locale)}
        </p>
        <h2 className="text-4xl tracking-tight">{t(locale, formula.name)}</h2>
        <p className="formula-band rounded-lg px-5 py-5 font-mono text-xl leading-snug break-words md:text-2xl">{formula.expression}</p>
        <button type="button" onClick={onAddReference} className="h-11 self-start rounded-md border border-line bg-paper px-3 text-sm">
          {t(locale, "Lisää omaan työtilaan")}
        </button>
        <p className="text-pretty text-muted">{t(locale, formula.blurb)}</p>
      </header>

      {fields.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((input) => (
            <FieldControl key={input.id} input={input} value={values[input.id] ?? ""} onChange={(value) => onChange(input.id, value)} />
          ))}
        </div>
      ) : null}

      {fields.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onReset} className="flex h-11 items-center gap-2 rounded-md border border-line bg-paper px-3 text-sm">
            <RotateCcw className="size-4" aria-hidden="true" />
            {t(locale, "Palauta esimerkki")}
          </button>
        </div>
      ) : null}

      {formula.tables?.map((table) => (
        <section key={table.title} className="overflow-hidden rounded-xl border border-line bg-paper">
          <h3 className="border-b border-line px-4 py-3 font-mono text-xs tracking-wide text-muted uppercase">{t(locale, table.title)}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-bg text-ink">
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} className="px-3 py-3 font-medium whitespace-nowrap">
                      {t(locale, column)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((cells) => (
                  <tr key={cells.join("|")} className="border-b border-line last:border-b-0">
                    {cells.map((cell, index) => (
                      <td
                        key={`${cells[0]}-${index}`}
                        className={clsx("px-3 py-3 align-top", index === 0 ? "font-medium" : "font-mono whitespace-nowrap")}
                      >
                        {t(locale, cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {!reference ? (
        <section className="result-panel overflow-hidden rounded-xl">
          <div className="result-line flex items-center justify-between gap-3 border-b px-4 py-3">
            <h3 className="result-muted font-mono text-xs tracking-wide uppercase">{t(locale, "Tulos")}</h3>
            {result.status === "ok" ? (
              <div className="flex flex-wrap justify-end gap-2">
                <button type="button" onClick={onSaveCalculation} className="flex h-11 items-center gap-2 rounded-md bg-primary-fill px-3 text-sm font-medium text-on-primary">
                  {t(locale, "Tallenna työtilaan")}
                </button>
                <button
                  type="button"
                  onClick={onCopy}
                  className="flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm"
                >
                  {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                  {copied ? t(locale, "Kopioitu") : t(locale, "Kopioi")}
                </button>
              </div>
            ) : null}
          </div>
          {result.status === "ok" ? (
            <ul aria-live="polite" className="px-4">
              {result.rows.map((line) => (
                <li key={line.id} className="result-line flex items-start justify-between gap-4 border-b py-3 last:border-b-0">
                  <span className="result-muted w-2/5 shrink-0 text-sm">{t(locale, line.label)}</span>
                  <span
                    className={clsx(
                      "min-w-0 text-right font-mono break-all tabular-nums",
                      line.emphasis ? "font-display text-2xl" : "text-sm",
                    )}
                  >
                    {t(locale, line.value)}
                    {line.unit ? <span className="result-muted"> {t(locale, line.unit)}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : result.status === "error" ? (
            <p className="result-error px-4 py-5 text-sm">{t(locale, result.message)}</p>
          ) : (
            <p className="result-muted px-4 py-5 text-sm">{t(locale, "Täytä kentät, niin tulos lasketaan.")}</p>
          )}
        </section>
      ) : null}

      {formula.note ? <p className="text-sm text-pretty text-muted">{t(locale, formula.note)}</p> : null}
    </article>
  );
}
