type MockLinesProps = {
  widths: string[];
  dark?: boolean;
  className?: string;
};

function cx(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

function MockLines({ widths, dark = false, className }: MockLinesProps) {
  return (
    <div className={cx("space-y-2.5", className)}>
      {widths.map((width, index) => (
        <div
          key={`${width}-${index}`}
          className={cx("mock-line", dark && "mock-line-dark")}
          style={{ width }}
        />
      ))}
    </div>
  );
}

function MockChrome({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className={cx("mock-dot", dark && "mock-dot-dark")} />
        <span className={cx("mock-dot", dark && "mock-dot-dark")} />
        <span className={cx("mock-dot", dark && "mock-dot-dark")} />
      </div>
      <span className={cx("text-[11px] font-medium tracking-[0.18em] uppercase", dark ? "text-white/45" : "text-black/35")}>
        {label}
      </span>
    </div>
  );
}

function StatChip({ value, label }: { value: string; label: string }) {
  return (
    <div className="mock-chip">
      <span className="text-[13px] font-semibold text-fg">{value}</span>
      <span className="text-[11px] text-fg-muted">{label}</span>
    </div>
  );
}

export function HeroProductMockup() {
  return (
    <div className="mock-shell relative overflow-hidden p-4 sm:p-5">
      <div className="absolute -top-10 right-10 h-32 w-32 rounded-full bg-brand/15 blur-3xl" />
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="mock-window p-5">
          <MockChrome label="recruiterDesk" />
          <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <div className="rounded-[20px] border border-black/8 bg-white p-4 shadow-[0_18px_48px_rgba(32,28,20,0.08)]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/35">candidateSearch</p>
                    <p className="mt-1 text-[15px] font-semibold text-black/80">Ex-Big 4 into SaaS sales</p>
                  </div>
                  <div className="rounded-full bg-black/6 px-3 py-1 text-[11px] font-medium text-black/55">12 matches</div>
                </div>
                <MockLines widths={["100%", "92%", "66%"]} className="mt-4" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {["Candidate reuse", "Client pipeline"].map((title, index) => (
                  <div key={title} className="rounded-[18px] border border-black/6 bg-[#f8f6f2] p-4">
                    <p className="text-[12px] font-medium text-black/45">{title}</p>
                    <p className="mt-2 text-[20px] font-semibold tracking-tight text-black/80">
                      {index === 0 ? "31%" : "18 roles"}
                    </p>
                    <MockLines widths={["88%", "74%"]} className="mt-3" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="mock-window-dark p-4">
                <MockChrome label="aiNotes" dark />
                <p className="mt-4 text-[15px] font-semibold text-white/90">AI summary ready</p>
                <MockLines widths={["100%", "86%", "72%"]} dark className="mt-3" />
                <div className="mt-4 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-medium text-white/65">
                  role fit, follow-up, next call
                </div>
              </div>

              <div className="rounded-[18px] border border-black/8 bg-white p-4 shadow-[0_16px_40px_rgba(32,28,20,0.08)]">
                <p className="text-[12px] font-medium text-black/45">Sequence health</p>
                <div className="mt-3 flex items-end justify-between gap-3">
                  <p className="text-[22px] font-semibold tracking-tight text-black/80">64%</p>
                  <p className="text-[12px] text-black/45">reply rate lift</p>
                </div>
                <div className="mt-4 grid gap-2">
                  <div className="h-2 rounded-full bg-black/8">
                    <div className="h-2 w-[72%] rounded-full bg-black/70" />
                  </div>
                  <div className="h-2 rounded-full bg-black/8">
                    <div className="h-2 w-[48%] rounded-full bg-brand-light/80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="mock-window p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/35">workflow01</p>
            <p className="mt-2 text-[16px] font-semibold text-black/80">Capture every conversation.</p>
            <MockLines widths={["100%", "90%", "68%"]} className="mt-4" />
          </div>
          <div className="mock-window-dark p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">workflow02</p>
            <p className="mt-2 text-[16px] font-semibold text-white/90">Find the right people faster.</p>
            <MockLines widths={["100%", "82%", "70%"]} dark className="mt-4" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <StatChip value="7 days" label="migration" />
            <StatChip value="5 tools" label="replaced with 1" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkflowBridgeMockup() {
  return (
    <div className="mock-shell-alt relative overflow-hidden p-5">
      <div className="mock-window p-5">
        <MockChrome label="oneWorkflow" />
        <MockLines widths={["28%", "100%", "78%", "60%"]} className="mt-5" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="mock-window p-4">
          <div className="flex items-start gap-3">
            <div className="mock-avatar" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-black/75">CRM and ATS</p>
              <MockLines widths={["94%", "68%"]} className="mt-3" />
            </div>
          </div>
        </div>
        <div className="mock-window-dark p-4">
          <div className="flex items-start gap-3">
            <div className="mock-avatar-dark" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold text-white/90">Search, outreach, and AI</p>
              <MockLines widths={["94%", "70%"]} dark className="mt-3" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 right-5 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-black/50 shadow-[0_8px_24px_rgba(32,28,20,0.08)]">
        Step 01
      </div>
    </div>
  );
}

export function SearchInsightMockup() {
  return (
    <div className="mock-shell-alt p-4">
      <div className="mock-window p-4">
        <MockChrome label="semanticSearch" />
        <div className="mt-5 rounded-[18px] border border-black/8 bg-[#f7f5f1] p-4">
          <p className="text-[12px] font-medium text-black/45">Search</p>
          <p className="mt-2 text-[16px] font-semibold text-black/80">Find ex-consultants now selling into fintech.</p>
        </div>
        <div className="mt-4 space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-[18px] border border-black/8 bg-white px-4 py-3">
              <div className="mock-avatar" />
              <div className="flex-1">
                <MockLines widths={["64%", "90%"]} />
              </div>
              <div className="rounded-full bg-black/6 px-3 py-1 text-[11px] font-medium text-black/50">
                {item === 1 ? "best fit" : `match 0${item}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PipelineWorkspaceMockup() {
  return (
    <div className="mock-shell p-4">
      <div className="mock-window-dark p-4">
        <MockChrome label="pipeline" dark />
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {["Sourced", "Shortlist", "Interviews"].map((stage, index) => (
            <div key={stage} className="rounded-[18px] border border-white/8 bg-white/4 p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-medium text-white/72">{stage}</p>
                <span className="text-[11px] text-white/45">0{index + 2}</span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="rounded-[14px] border border-white/8 bg-white/6 p-3">
                  <MockLines widths={["70%", "92%"]} dark />
                </div>
                <div className="rounded-[14px] border border-white/8 bg-white/4 p-3">
                  <MockLines widths={["62%", "88%"]} dark />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SequenceAutomationMockup() {
  return (
    <div className="mock-shell-alt p-4">
      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="mock-window p-4">
          <MockChrome label="sequenceBuilder" />
          <MockLines widths={["45%", "92%", "82%"]} className="mt-5" />
          <div className="mt-4 rounded-[18px] border border-black/8 bg-white p-4">
            <MockLines widths={["88%", "94%", "70%"]} />
          </div>
        </div>
        <div className="mock-window-dark p-4">
          <MockChrome label="replySignals" dark />
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {["email", "linkedin", "sms", "follow-up"].map((item) => (
              <div key={item} className="rounded-[18px] border border-white/8 bg-white/4 p-4">
                <p className="text-[12px] font-medium capitalize text-white/58">{item}</p>
                <MockLines widths={["84%", "62%"]} dark className="mt-3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingStackMockup() {
  return (
    <div className="mock-shell-alt p-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { name: "Core", price: "$69", tone: "light" as const },
          { name: "Agency", price: "$119", tone: "dark" as const },
          { name: "Elite", price: "Custom", tone: "light" as const },
        ].map((plan) => (
          <div
            key={plan.name}
            className={cx(
              "rounded-[24px] border p-4",
              plan.tone === "dark"
                ? "border-white/8 bg-[#1f1d22] text-white"
                : "border-black/8 bg-white text-black/80 shadow-[0_16px_40px_rgba(32,28,20,0.08)]",
            )}
          >
            <p className={cx("text-[12px] font-medium", plan.tone === "dark" ? "text-white/58" : "text-black/45")}>
              {plan.name}
            </p>
            <p className="mt-3 text-[28px] font-semibold tracking-tight">{plan.price}</p>
            <MockLines
              widths={["100%", "72%", "84%"]}
              dark={plan.tone === "dark"}
              className="mt-4"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProofBoardMockup() {
  return (
    <div className="mock-shell p-4">
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="mock-window-dark p-5">
          <MockChrome label="customerStory" dark />
          <p className="mt-5 text-[22px] font-semibold tracking-tight text-white/92">5 tools replaced with 1</p>
          <MockLines widths={["100%", "86%", "68%"]} dark className="mt-4" />
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-[18px] border border-white/8 bg-white/4 p-3">
              <p className="text-[11px] text-white/45">time to hire</p>
              <p className="mt-2 text-[18px] font-semibold text-white/88">-50%</p>
            </div>
            <div className="rounded-[18px] border border-white/8 bg-white/4 p-3">
              <p className="text-[11px] text-white/45">migration</p>
              <p className="mt-2 text-[18px] font-semibold text-white/88">7 days</p>
            </div>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="mock-window p-4">
              <div className="flex items-start gap-3">
                <div className="mock-avatar" />
                <div className="flex-1">
                  <MockLines widths={["62%", "92%", "80%"]} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AgentsConsoleMockup() {
  return (
    <div className="mock-shell p-4">
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="mock-window p-4">
          <MockChrome label="agents" />
          <div className="mt-5 space-y-3">
            {["Match", "Notetaker", "Source", "Outreach"].map((agent, index) => (
              <div
                key={agent}
                className={cx(
                  "rounded-[18px] border px-4 py-3",
                  index === 1
                    ? "border-black/12 bg-[#efece6]"
                    : "border-black/8 bg-white",
                )}
              >
                <p className="text-[13px] font-semibold text-black/80">{agent}</p>
                <MockLines widths={["78%", "52%"]} className="mt-3" />
              </div>
            ))}
          </div>
        </div>
        <div className="mock-window-dark p-5">
          <MockChrome label="agentBrief" dark />
          <p className="mt-5 text-[18px] font-semibold text-white/92">Call summary is ready.</p>
          <MockLines widths={["100%", "88%", "94%", "74%"]} dark className="mt-4" />
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["skills", "follow-up", "crm update"].map((item) => (
              <div key={item} className="rounded-[18px] border border-white/8 bg-white/4 p-3">
                <p className="text-[11px] font-medium capitalize text-white/45">{item}</p>
                <MockLines widths={["84%", "60%"]} dark className="mt-3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
