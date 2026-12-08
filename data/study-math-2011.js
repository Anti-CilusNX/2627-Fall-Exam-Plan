// ============================================================================
// MATH 2011 (L2) — Introduction to Multivariable Calculus
// Detailed Bilingual Notes (7 Chapters) & HKUST-Aligned Written Practice Paper
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["math-2011"] = {
  detailedNotes: [
    // ------------------------------------------------------------------------
    // Chapter 1: Vectors, Planes, Distances & Quadric Surfaces
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch1",
      title: {
        en: "1. Vectors, Planes, Distances & Quadric Surfaces",
        zh: "1. 向量、平面、距離與二次曲面"
      },
      subtitle: {
        en: "Dot/Cross Products, Point-to-Plane Distance, Completing the Square & Traces",
        zh: "點積與叉積、點到平面距離、配方法與截線（Traces）"
      },
      concepts: [
        {
          en: "**Dot & Cross Products Geometry**: For nonzero vectors $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^3$, $\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\alpha$ tests orthogonality ($\\mathbf{u}\\perp\\mathbf{v} \\iff \\mathbf{u}\\cdot\\mathbf{v}=0$) and gives projection $\\text{Proj}_{\\mathbf{u}}(\\mathbf{v}) = \\frac{\\mathbf{v}\\cdot\\mathbf{u}}{\\|\\mathbf{u}\\|^2}\\mathbf{u}$. The cross product $\\mathbf{u} \\times \\mathbf{v}$ is orthogonal to both vectors, with $\\|\\mathbf{u}\\times\\mathbf{v}\\|$ equal to parallelogram area ($\\frac{1}{2}\\|\\mathbf{u}\\times\\mathbf{v}\\|$ for a triangle), while $|\\mathbf{w}\\cdot(\\mathbf{u}\\times\\mathbf{v})|$ gives parallelepiped volume ($\\frac{1}{6}$ for a tetrahedron).",
          zh: "**點積與叉積的幾何意義**：對非零向量 $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^3$，點積 $\\mathbf{u} \\cdot \\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\alpha$ 用於檢驗垂直（$\\mathbf{u}\\perp\\mathbf{v} \\iff \\mathbf{u}\\cdot\\mathbf{v}=0$）並求投影 $\\text{Proj}_{\\mathbf{u}}(\\mathbf{v}) = \\frac{\\mathbf{v}\\cdot\\mathbf{u}}{\\|\\mathbf{u}\\|^2}\\mathbf{u}$。叉積 $\\mathbf{u} \\times \\mathbf{v}$ 同時垂直於兩向量，其長度 $\\|\\mathbf{u}\\times\\mathbf{v}\\|$ 為平行四邊形面積（三角形為其 $\\frac{1}{2}$），三重純量積 $|\\mathbf{w}\\cdot(\\mathbf{u}\\times\\mathbf{v})|$ 為平行六面體體積（四面體則乘 $\\frac{1}{6}$）。"
        },
        {
          en: "**Lines, Planes & Shortest Distance**: A plane through $P(x_0, y_0, z_0)$ with normal $\\mathbf{n} = \\langle a, b, c \\rangle$ satisfies $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$. Two nonparallel planes intersect in a line with direction $\\mathbf{v} = \\mathbf{n}_1 \\times \\mathbf{n}_2$. From an external point $Q(x_1, y_1, z_1)$ to $ax+by+cz=k$, the shortest distance is $$d = \\frac{|ax_1 + by_1 + cz_1 - k|}{\\sqrt{a^2 + b^2 + c^2}},$$ and the closest point on the plane is $\\mathbf{q} - \\frac{ax_1+by_1+cz_1-k}{\\|\\mathbf{n}\\|^2}\\mathbf{n}$.",
          zh: "**直線、平面與最短距離**：過點 $P(x_0, y_0, z_0)$ 且法向量為 $\\mathbf{n} = \\langle a, b, c \\rangle$ 的平面方程式為 $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$。兩不平行平面的交線方向為 $\\mathbf{v} = \\mathbf{n}_1 \\times \\mathbf{n}_2$。點 $Q(x_1, y_1, z_1)$ 到平面 $ax+by+cz=k$ 的最短距離為 $$d = \\frac{|ax_1 + by_1 + cz_1 - k|}{\\sqrt{a^2 + b^2 + c^2}},$$ 而平面上最接近 $Q$ 的點為 $\\mathbf{q} - \\frac{ax_1+by_1+cz_1-k}{\\|\\mathbf{n}\\|^2}\\mathbf{n}$。"
        },
        {
          en: "**Cylinders & Completing the Square**: If one variable is missing from an equation (e.g., $x^2 + z^2 = 4$, missing $y$), the surface is a **cylinder** formed by extruding the 2D curve parallel to the missing variable's axis. For general second-degree equations containing linear terms ($Dx + Ey + Fz$), always **complete the square** in each variable first to shift the center to $(h, k, l)$ before classifying.",
          zh: "**柱面與配方法**：若曲面方程式中缺少某一個變數（例如 $x^2 + z^2 = 4$ 缺少 $y$），則該曲面為沿該變數坐標軸方向延伸的**柱面**。對於含一次項（$Dx + Ey + Fz$）的一般二次方程式，務必先對各變數進行**配方法**找出中心 $(h, k, l)$，再判斷曲面類型。"
        },
        {
          en: "**Quadric Surface Classification & Traces**: Setting one coordinate constant (e.g., $z = c$) produces a 2D **trace** (cross-section). Standard centered forms ($a,b,c>0$): **Ellipsoid** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$ (all $+$, $=1$); **Elliptic Cone** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0$ (RHS $=0$); **Hyperboloid of One Sheet** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$ (one minus, $=1$); **Hyperboloid of Two Sheets** $-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$ (two minuses, $=1$); **Elliptic Paraboloid** $z = \\frac{x^2}{a^2}+\\frac{y^2}{b^2}$ (one linear variable, same signs); **Hyperbolic Paraboloid** $z = \\frac{x^2}{a^2}-\\frac{y^2}{b^2}$ (saddle, opposite signs).",
          zh: "**二次曲面分類與截線**：固定一個坐標為常數（如 $z=c$）可得二維**截線（Trace）**。標準形（$a,b,c>0$）：**橢球面** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$（全正且等於 $1$）；**橢圓錐面** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=0$（右式為 $0$）；**單葉雙曲面** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$（一負號且等於 $1$）；**雙葉雙曲面** $-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$（兩負號且等於 $1$）；**橢圓拋物面** $z = \\frac{x^2}{a^2}+\\frac{y^2}{b^2}$（一個一次項且同號）；**雙曲拋物面（馬鞍面）** $z = \\frac{x^2}{a^2}-\\frac{y^2}{b^2}$（異號）。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 200" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Point-to-plane projection and quadric surface signatures" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
          </marker>
          <marker id="arr-m2011-ch1b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="200" rx="8" fill="#ffffff"/>
        <!-- Left: Point to Plane Distance -->
        <polygon points="28,155 110,105 255,118 175,172" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="196" y="158" fill="#5b21b6" font-size="11" font-weight="700">Π: ax+by+cz=k</text>
        <circle cx="135" cy="40" r="4" fill="#dc2626"/>
        <text x="143" y="42" fill="#dc2626" font-size="11" font-weight="700">Q(x₁,y₁,z₁)</text>
        <circle cx="135" cy="136" r="4" fill="#0f172a"/>
        <text x="142" y="148" fill="#0f172a" font-size="10.5" font-weight="700">Closest Q*</text>
        <line x1="135" y1="40" x2="135" y2="131" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-m2011-ch1b)"/>
        <text x="108" y="90" fill="#dc2626" font-size="11" font-weight="700">d</text>
        <line x1="78" y1="138" x2="78" y2="85" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr-m2011-ch1)"/>
        <text x="84" y="95" fill="#7c3aed" font-size="11" font-weight="700">n = ⟨a,b,c⟩</text>
        <polyline points="135,126 145,126 145,136" fill="none" stroke="#0f172a" stroke-width="1.4"/>
        <text x="25" y="190" fill="#334155" font-size="10.5">d = |ax₁+by₁+cz₁−k| / ‖n‖</text>

        <!-- Right: Quadric Trace & Sign Table -->
        <rect x="280" y="14" width="266" height="172" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="292" y="34" fill="#0f172a" font-size="11.5" font-weight="700">Quadric Signatures (Quadratic = RHS)</text>
        <text x="292" y="55" fill="#2563eb" font-size="10.5" font-weight="700">(+, +, +) = 1  →  Ellipsoid</text>
        <text x="292" y="75" fill="#7c3aed" font-size="10.5" font-weight="700">(+, +, −) = 1  →  1-Sheet Hyperboloid</text>
        <text x="292" y="95" fill="#dc2626" font-size="10.5" font-weight="700">(−, −, +) = 1  →  2-Sheet Hyperboloid</text>
        <text x="292" y="115" fill="#0d9488" font-size="10.5" font-weight="700">(+, +, −) = 0  →  Elliptic Cone</text>
        <text x="292" y="138" fill="#0f172a" font-size="10.5" font-weight="700">z = x²/a² + y²/b² → Elliptic Paraboloid</text>
        <text x="292" y="158" fill="#0f172a" font-size="10.5" font-weight="700">z = x²/a² − y²/b² → Saddle (Hyperbolic)</text>
        <text x="292" y="177" fill="#64748b" font-size="10">Axis of symmetry = variable with odd sign</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 1.1: Left — orthogonal projection from Q onto plane Π; Right — sign-pattern rules for classifying quadric surfaces.",
        zh: "圖 1.1：左 — 點 Q 向平面 Π 的正交投影與最短距離；右 — 依平方項正負號快速判斷二次曲面類型。"
      },
      methodSteps: [
        {
          en: "For a plane through three points $P, Q, R$: form two edge vectors $\\overrightarrow{PQ}, \\overrightarrow{PR}$, take $\\mathbf{n} = \\overrightarrow{PQ}\\times\\overrightarrow{PR}$, and write $\\mathbf{n}\\cdot\\langle x-x_P, y-y_P, z-z_P\\rangle = 0$.",
          zh: "求過三點 $P, Q, R$ 的平面：先構成兩邊向量 $\\overrightarrow{PQ}, \\overrightarrow{PR}$，取法向量 $\\mathbf{n} = \\overrightarrow{PQ}\\times\\overrightarrow{PR}$，再代入點法式 $\\mathbf{n}\\cdot\\langle x-x_P, y-y_P, z-z_P\\rangle = 0$。"
        },
        {
          en: "For two intersecting planes: check $\\mathbf{n}_1 \\times \\mathbf{n}_2 \\ne \\mathbf{0}$; set one coordinate (e.g., $z=0$) to solve for a common point $P_0$, then write $\\mathbf{r}(t) = \\mathbf{p}_0 + t(\\mathbf{n}_1 \\times \\mathbf{n}_2)$.",
          zh: "求兩平面交線：先確認 $\\mathbf{n}_1 \\times \\mathbf{n}_2 \\ne \\mathbf{0}$，設某個坐標（如 $z=0$）解出一個公共點 $P_0$，交線即為 $\\mathbf{r}(t) = \\mathbf{p}_0 + t(\\mathbf{n}_1 \\times \\mathbf{n}_2)$。"
        },
        {
          en: "To identify a quadric surface: group $x, y, z$ terms, factor out leading coefficients, complete the square, and divide by the constant on the RHS to get $1$ or $0$ (if all quadratic).",
          zh: "辨識二次曲面：按 $x, y, z$ 分組並提出係數，完成配方法後，若無一次剩餘項則將常數移至右邊並同除以該常數使其化為 $1$ 或 $0$。"
        },
        {
          en: "Determine the symmetry axis immediately from the variable with the **different sign** (for hyperboloids/cones) or the **linear variable** (for paraboloids), then inspect 2D traces in $x=h, y=k, z=l$ to confirm.",
          zh: "從**異號項**（雙曲面/錐面）或**一次項**（拋物面）直接讀出對稱軸方向，再取 $x=h, y=k, z=l$ 的二維截線加以確認。"
        }
      ],
      workedExample: {
        problem: {
          en: "Complete the square to classify the surface $4x^2 - y^2 + 4z^2 - 8x - 4y - 16z + 12 = 0$, state its center and symmetry axis, and find the shortest distance from its center to the plane $2x - y + 2z = 11$.",
          zh: "利用配方法化簡並分類曲面 $4x^2 - y^2 + 4z^2 - 8x - 4y - 16z + 12 = 0$，寫出其中心與對稱軸，並求該中心到平面 $2x - y + 2z = 11$ 的最短距離。"
        },
        steps: [
          {
            en: "Group by variable and factor leading coefficients: $4(x^2 - 2x) - (y^2 + 4y) + 4(z^2 - 4z) = -12$.",
            zh: "按變數分組並提出係數：$4(x^2 - 2x) - (y^2 + 4y) + 4(z^2 - 4z) = -12$。"
          },
          {
            en: "Complete the squares: $4[(x-1)^2 - 1] - [(y+2)^2 - 4] + 4[(z-2)^2 - 4] = -12 \\implies 4(x-1)^2 - (y+2)^2 + 4(z-2)^2 = 4$.",
            zh: "配方整理：$4[(x-1)^2 - 1] - [(y+2)^2 - 4] + 4[(z-2)^2 - 4] = -12 \\implies 4(x-1)^2 - (y+2)^2 + 4(z-2)^2 = 4$。"
          },
          {
            en: "Divide by $4$: $(x-1)^2 - \\frac{(y+2)^2}{4} + (z-2)^2 = 1$. There is one minus sign and RHS $= 1$, so it is a **hyperboloid of one sheet** centered at $(1, -2, 2)$ with symmetry axis parallel to the **$y$-axis** (the $y=-2$ trace is the circle $(x-1)^2+(z-2)^2=1$).",
            zh: "兩邊同除以 $4$：$(x-1)^2 - \\frac{(y+2)^2}{4} + (z-2)^2 = 1$。含有一個負號且右式為 $1$，故為中心在 $(1, -2, 2)$、對稱軸平行於 **$y$ 軸** 的**單葉雙曲面**（$y=-2$ 截線為半徑 $1$ 之圓）。"
          },
          {
            en: "Distance from $(1, -2, 2)$ to $2x - y + 2z = 11$: $d = \\frac{|2(1) - (-2) + 2(2) - 11|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-3|}{3} = 1$.",
            zh: "點 $(1, -2, 2)$ 到平面 $2x - y + 2z = 11$ 的距離：$d = \\frac{|2(1) - (-2) + 2(2) - 11|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|-3|}{3} = 1$。"
          }
        ],
        answer: {
          en: "Hyperboloid of one sheet centered at $(1, -2, 2)$, axis parallel to the $y$-axis; distance $d = 1$.",
          zh: "單葉雙曲面，中心為 $(1, -2, 2)$，對稱軸平行於 $y$ 軸；距離 $d = 1$。"
        }
      },
      examTraps: [
        {
          en: "**Sign error when factoring a negative sign**: In $-(y^2 + 4y)$, completing the square gives $-[(y+2)^2 - 4] = -(y+2)^2 + 4$, NOT $-4$ on the LHS!",
          zh: "**負號配方出錯**：在 $-(y^2 + 4y)$ 中配方會得到 $-[(y+2)^2 - 4] = -(y+2)^2 + 4$，展開時常數項是 $+4$ 而非 $-4$！"
        },
        {
          en: "**Confusing 1-sheet vs. 2-sheet hyperboloids**: Always move the constant to the RHS and make it **positive** ($+1$) before counting minus signs! E.g., $x^2 + y^2 - z^2 = -1$ becomes $-x^2 - y^2 + z^2 = 1$ (two sheets!).",
          zh: "**混淆單葉與雙葉雙曲面**：數負號之前，務必先把常數移到等號右邊並化為**正數**（$+1$）！例如 $x^2 + y^2 - z^2 = -1$ 實為 $-x^2 - y^2 + z^2 = 1$（雙葉雙曲面）。"
        },
        {
          en: "**Forgetting to normalize $\\mathbf{n}$ in distance**: $d = \\frac{|ax_1+by_1+cz_1-k|}{\\|\\mathbf{n}\\|}$, whereas the closest-point offset uses $\\|\\mathbf{n}\\|^2$ in the denominator.",
          zh: "**距離公式忘記除以 $\\|\\mathbf{n}\\|$**：距離分母為 $\\|\\mathbf{n}\\|$，而投影求最近點時分母才是 $\\|\\mathbf{n}\\|^2$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 2: Parametric Curves, Motion, Curvature & Polar Geometry
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch2",
      title: {
        en: "2. Parametric Curves, Motion, Curvature & Polar Geometry",
        zh: "2. 參數曲線、運動學、曲率與極坐標幾何"
      },
      subtitle: {
        en: "Curve Parametrization, Tangent Lines, T/N/B Frame, Curvature κ & Polar Area/Length",
        zh: "曲線參數化、切線、T/N/B 標架、曲率 κ 與極坐標面積/弧長"
      },
      concepts: [
        {
          en: "**Parametrizing Intersection Curves**: When a curve is defined by two surface equations, parametrize the simpler equation first and substitute into the second. Key templates: line segment $A\\to B$ uses $\\mathbf{r}(t) = (1-t)\\mathbf{a} + t\\mathbf{b}$ ($0\\le t\\le 1$); ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ uses $x=a\\cos t, y=b\\sin t$; hyperbola branch $xy=k$ uses $x=t, y=k/t$.",
          zh: "**交線的參數化技巧**：當曲線由兩個曲面聯立定義時，先將較簡單的方程式參數化，再代入另一個方程式求剩餘坐標。常用模板：線段 $A\\to B$ 用 $\\mathbf{r}(t)=(1-t)\\mathbf{a}+t\\mathbf{b}$ ($0\\le t\\le 1$)；橢圓用 $x=a\\cos t, y=b\\sin t$；雙曲線 $xy=k$ 用 $x=t, y=k/t$。"
        },
        {
          en: "**Motion, Arc Length & Unit-Speed**: Velocity is $\\mathbf{v}(t)=\\mathbf{r}'(t)$ and acceleration is $\\mathbf{a}(t)=\\mathbf{v}'(t)$. Displacement is $\\mathbf{r}(b)-\\mathbf{r}(a)$, while **distance traveled (arc length)** is $s = \\int_a^b \\|\\mathbf{r}'(t)\\|\\,dt$. Inverting $s(t)$ gives the arc-length parametrization $\\mathbf{r}(t(s))$ with unit speed $\\|\\mathbf{r}'(s)\\|=1$.",
          zh: "**運動學與弧長**：速度為 $\\mathbf{v}(t)=\\mathbf{r}'(t)$，加速度為 $\\mathbf{a}(t)=\\mathbf{v}'(t)$。位移是 $\\mathbf{r}(b)-\\mathbf{r}(a)$，而**行走總距離（弧長）**為 $s = \\int_a^b \\|\\mathbf{r}'(t)\\|\\,dt$。將 $s(t)$ 反解並代回可得單位速率參數化 $\\mathbf{r}(t(s))$。"
        },
        {
          en: "**Frenet Frame (T, N, B) & Curvature**: At any regular point ($\\mathbf{r}'\\ne\\mathbf{0}$), the unit tangent is $\\mathbf{T}=\\frac{\\mathbf{r}'}{\\|\\mathbf{r}'\\|}$, principal unit normal is $\\mathbf{N}=\\frac{\\mathbf{T}'}{\\|\\mathbf{T}'\\|}$ (pointing inward toward the turn), and binormal is $\\mathbf{B}=\\mathbf{T}\\times\\mathbf{N}$. Curvature measures bending rate per unit arc length: $$\\kappa(t) = \\frac{\\|\\mathbf{T}'(t)\\|}{\\|\\mathbf{r}'(t)\\|} = \\frac{\\|\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\|}{\\|\\mathbf{r}'(t)\\|^3}.$$",
          zh: "**Frenet 標架（T, N, B）與曲率**：在正則點（$\\mathbf{r}'\\ne\\mathbf{0}$），單位切向量 $\\mathbf{T}=\\frac{\\mathbf{r}'}{\\|\\mathbf{r}'\\|}$，主法向量 $\\mathbf{N}=\\frac{\\mathbf{T}'}{\\|\\mathbf{T}'\\|}$（指向曲線彎曲內側），副法向量 $\\mathbf{B}=\\mathbf{T}\\times\\mathbf{N}$。曲率表示單位弧長的方向變化率：$$\\kappa(t) = \\frac{\\|\\mathbf{T}'(t)\\|}{\\|\\mathbf{r}'(t)\\|} = \\frac{\\|\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\|}{\\|\\mathbf{r}'(t)\\|^3}。$$"
        },
        {
          en: "**Polar Geometry ($x=r\\cos\\theta, y=r\\sin\\theta$)**: On a sector $\\alpha\\le\\theta\\le\\beta$ traced once with $r_{\\text{outer}}\\ge r_{\\text{inner}}\\ge 0$, the area and arc length are $$A = \\frac{1}{2}\\int_\\alpha^\\beta (r_{\\text{outer}}^2 - r_{\\text{inner}}^2)\\,d\\theta, \\qquad L = \\int_\\alpha^\\beta \\sqrt{r(\\theta)^2 + [r'(\\theta)]^2}\\,d\\theta.$$ Cartesian tangent slope is $\\frac{dy}{dx} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta}$.",
          zh: "**極坐標幾何（$x=r\\cos\\theta, y=r\\sin\\theta$）**：在輻角區間 $\\alpha\\le\\theta\\le\\beta$ 單次掃過的區域面積與弧長分別為 $$A = \\frac{1}{2}\\int_\\alpha^\\beta (r_{\\text{outer}}^2 - r_{\\text{inner}}^2)\\,d\\theta, \\qquad L = \\int_\\alpha^\\beta \\sqrt{r(\\theta)^2 + [r'(\\theta)]^2}\\,d\\theta。$$ 直角坐標切線斜率為 $\\frac{dy}{dx} = \\frac{r'\\sin\\theta + r\\cos\\theta}{r'\\cos\\theta - r\\sin\\theta}$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Space curve TNB frame and polar sector area" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arr-m2011-ch2r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <marker id="arr-m2011-ch2g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="190" rx="8" fill="#ffffff"/>
        <!-- Left: T, N, B Frame -->
        <path d="M 35 145 Q 115 45 245 120" fill="none" stroke="#334155" stroke-width="2.5"/>
        <circle cx="130" cy="87" r="4" fill="#0f172a"/>
        <line x1="130" y1="87" x2="195" y2="80" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2011-ch2)"/>
        <text x="199" y="83" fill="#2563eb" font-size="11.5" font-weight="700">T</text>
        <line x1="130" y1="87" x2="138" y2="145" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2011-ch2r)"/>
        <text x="144" y="147" fill="#dc2626" font-size="11.5" font-weight="700">N (inward)</text>
        <line x1="130" y1="87" x2="100" y2="35" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arr-m2011-ch2g)"/>
        <text x="80" y="30" fill="#0d9488" font-size="11.5" font-weight="700">B = T × N</text>
        <text x="25" y="176" fill="#334155" font-size="10.5">Osculating plane spanned by T and N</text>

        <!-- Right: Polar Area Sector -->
        <line x1="330" y1="145" x2="530" y2="145" stroke="#475569" stroke-width="1.5"/>
        <line x1="350" y1="22" x2="350" y2="165" stroke="#475569" stroke-width="1.5"/>
        <path d="M 350 145 L 485 100 A 140 140 0 0 0 408 32 Z" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2"/>
        <line x1="350" y1="145" x2="485" y2="100" stroke="#7c3aed" stroke-width="1.5"/>
        <line x1="350" y1="145" x2="408" y2="32" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="455" y="128" fill="#5b21b6" font-size="10.5" font-weight="700">θ = α</text>
        <text x="380" y="55" fill="#5b21b6" font-size="10.5" font-weight="700">θ = β</text>
        <text x="415" y="92" fill="#0f172a" font-size="10.5" font-weight="700">dA = ½ r² dθ</text>
        <text x="342" y="176" fill="#334155" font-size="10.5">Check pole crossings &amp; trace count!</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 2.1: Left — Frenet frame (T, N, B) along a space curve; Right — polar sector integration dA = ½r² dθ.",
        zh: "圖 2.1：左 — 空間曲線的 Frenet 標架 (T, N, B)；右 — 極坐標扇形面積元素 dA = ½r² dθ。"
      },
      methodSteps: [
        {
          en: "To find the tangent line at a given point $P_0$: first solve $\\mathbf{r}(t_0) = P_0$ for $t_0$ matching **all** coordinates, then use $\\mathbf{r}(t_0) + s\\mathbf{r}'(t_0)$.",
          zh: "求過定點 $P_0$ 的切線：先解 $\\mathbf{r}(t_0) = P_0$ 找出同時滿足所有分量的 $t_0$，切線即為 $\\mathbf{r}(t_0) + s\\mathbf{r}'(t_0)$。"
        },
        {
          en: "When computing $\\kappa(t)$ at a specific $t_0$, evaluate $\\mathbf{r}'(t_0)$ and $\\mathbf{r}''(t_0)$ as numbers **first**, then take the cross product $\\mathbf{r}'(t_0)\\times\\mathbf{r}''(t_0)$.",
          zh: "求特定點 $t_0$ 的曲率 $\\kappa(t_0)$ 時，先將 $t_0$ 代入 $\\mathbf{r}'$ 與 $\\mathbf{r}''$ 得到常數向量，再做叉積 $\\mathbf{r}'(t_0)\\times\\mathbf{r}''(t_0)$。"
        },
        {
          en: "For polar area between two curves $r_1(\\theta)$ and $r_2(\\theta)$: sketch both curves, solve $r_1(\\theta)=r_2(\\theta)$ AND check the pole ($r=0$), and integrate $\\frac{1}{2}\\int (r_{\\text{outer}}^2 - r_{\\text{inner}}^2)\\,d\\theta$ over rays that actually belong to the region.",
          zh: "求兩極坐標曲線間的面積：先畫圖，聯立 $r_1(\\theta)=r_2(\\theta)$ 並檢查極點 ($r=0$) 是否相交，再沿真正穿過區域的射線積分 $\\frac{1}{2}\\int (r_{\\text{outer}}^2 - r_{\\text{inner}}^2)\\,d\\theta$。"
        },
        {
          en: "Remember $1 - \\cos^2 t$ or $1 + \\tan^2 t$ simplifications inside $\\|\\mathbf{r}'(t)\\|$ and $\\sqrt{r^2+(r')^2}$; use half-angle identities $\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2}$, $\\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}$ for exact no-calculator integration.",
          zh: "計算弧長與極坐標面積時，善用恆等式化簡根號，並用降冪公式 $\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2}$、$\\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}$ 進行無計算機精確積分。"
        }
      ],
      workedExample: {
        problem: {
          en: "For the circular helix $\\mathbf{r}(t) = \\langle 3\\cos t, \\; 3\\sin t, \\; 4t \\rangle$, find (a) the tangent line at $t = 0$, (b) the curvature $\\kappa(0)$, and (c) the arc length over $0 \\le t \\le 2\\pi$.",
          zh: "已知圓柱螺旋線 $\\mathbf{r}(t) = \\langle 3\\cos t, \\; 3\\sin t, \\; 4t \\rangle$，求 (a) 在 $t = 0$ 處的切線方程式，(b) 曲率 $\\kappa(0)$，以及 (c) $0 \\le t \\le 2\\pi$ 區間的弧長。"
        },
        steps: [
          {
            en: "Differentiate: $\\mathbf{r}'(t) = \\langle -3\\sin t, \\; 3\\cos t, \\; 4 \\rangle$, $\\mathbf{r}''(t) = \\langle -3\\cos t, \\; -3\\sin t, \\; 0 \\rangle$. Note constant speed $\\|\\mathbf{r}'(t)\\| = \\sqrt{9\\sin^2 t + 9\\cos^2 t + 16} = \\sqrt{25} = 5$.",
            zh: "求導：$\\mathbf{r}'(t) = \\langle -3\\sin t, \\; 3\\cos t, \\; 4 \\rangle$，$\\mathbf{r}''(t) = \\langle -3\\cos t, \\; -3\\sin t, \\; 0 \\rangle$。速率恆為常數 $\\|\\mathbf{r}'(t)\\| = \\sqrt{9+16} = 5$。"
          },
          {
            en: "At $t = 0$: $\\mathbf{r}(0) = \\langle 3, 0, 0 \\rangle$, $\\mathbf{r}'(0) = \\langle 0, 3, 4 \\rangle$, $\\mathbf{r}''(0) = \\langle -3, 0, 0 \\rangle$. Thus the tangent line is $\\mathbf{L}(s) = \\langle 3, 0, 0 \\rangle + s\\langle 0, 3, 4 \\rangle$.",
            zh: "在 $t = 0$ 時：$\\mathbf{r}(0) = \\langle 3, 0, 0 \\rangle$，$\\mathbf{r}'(0) = \\langle 0, 3, 4 \\rangle$，$\\mathbf{r}''(0) = \\langle -3, 0, 0 \\rangle$。切線為 $\\mathbf{L}(s) = \\langle 3, 0, 0 \\rangle + s\\langle 0, 3, 4 \\rangle$。"
          },
          {
            en: "Cross product at $t=0$: $\\mathbf{r}'(0) \\times \\mathbf{r}''(0) = \\langle 0, -12, 9 \\rangle$, whose norm is $\\sqrt{144 + 81} = 15$. Hence $\\kappa(0) = \\frac{15}{5^3} = \\frac{15}{125} = \\frac{3}{25}$.",
            zh: "叉積 $\\mathbf{r}'(0) \\times \\mathbf{r}''(0) = \\langle 0, -12, 9 \\rangle$，長度為 $\\sqrt{144+81}=15$，故曲率 $\\kappa(0) = \\frac{15}{5^3} = \\frac{3}{25}$。"
          },
          {
            en: "Arc length: $L = \\int_0^{2\\pi} \\|\\mathbf{r}'(t)\\|\\,dt = \\int_0^{2\\pi} 5\\,dt = 10\\pi$.",
            zh: "弧長：$L = \\int_0^{2\\pi} \\|\\mathbf{r}'(t)\\|\\,dt = \\int_0^{2\\pi} 5\\,dt = 10\\pi$。"
          }
        ],
        answer: {
          en: "(a) $\\langle 3, 3s, 4s \\rangle$; (b) $\\kappa(0) = \\frac{3}{25}$; (c) $L = 10\\pi$.",
          zh: "(a) 切線方程式 $\\langle 3, 3s, 4s \\rangle$；(b) 曲率 $\\kappa(0) = \\frac{3}{25}$；(c) 弧長 $L = 10\\pi$。"
        }
      },
      examTraps: [
        {
          en: "**Double-counting polar curves**: $r = 2\\sin\\theta$ traces the full circle on $[0, \\pi]$, NOT $[0, 2\\pi]$! Integrating to $2\\pi$ gives twice the true area/length.",
          zh: "**極坐標重複掃描**：$r = 2\\sin\\theta$ 在 $[0, \\pi]$ 就已畫完一整個圓，若積分到 $2\\pi$ 面積與弧長都會變成兩倍！"
        },
        {
          en: "**Missing pole intersections in polar**: Two curves $r = f(\\theta)$ and $r = g(\\theta)$ can intersect at the origin ($r=0$) at *different* $\\theta$ values, which solving $f(\\theta)=g(\\theta)$ will miss.",
          zh: "**漏掉極點交點**：兩極坐標曲線可能在不同的 $\\theta$ 值各自經過極點 $r=0$，單純解 $f(\\theta)=g(\\theta)$ 會遺漏此交點。"
        },
        {
          en: "**Confusing $\\frac{1}{2}\\int r^2\\,d\\theta$ with $\\iint r\\,dr\\,d\\theta$**: Sector area already has the $\\frac{1}{2}$ from integrating $\\int_0^{r(\\theta)} r\\,dr = \\frac{1}{2}r(\\theta)^2$.",
          zh: "**混淆面積公式**：扇形公式中的 $\\frac{1}{2}$ 其實就是先對 $r$ 積分 $\\int_0^{r(\\theta)} r\\,dr$ 得來的，切勿多乘一次。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 3: Multivariable Limits, Continuity & Partial Derivatives
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch3",
      title: {
        en: "3. Multivariable Limits, Continuity & Partial Derivatives",
        zh: "3. 多變數極限、連續性與偏導數"
      },
      subtitle: {
        en: "Two-Path Test, Polar Uniform Bounds, Limit Definitions & Differentiability",
        zh: "雙路徑檢驗、極坐標一致有界、偏導數定義與可微性階梯"
      },
      concepts: [
        {
          en: "**Disproving Limits (Two-Path Test)**: In $\\mathbb{R}^2$, $(x,y)\\to(0,0)$ along infinitely many curves. If two paths (e.g., $y=mx$ vs. $y=kx^2$) yield different limiting values, the limit **does not exist (DNE)**. Agreement along all straight lines $y=mx$ NEVER proves a limit exists!",
          zh: "**否定極限存在（雙路徑檢驗）**：在 $\\mathbb{R}^2$ 中，點 $(x,y)$ 可沿無限多條路徑趨近 $(0,0)$。只要找出兩條路徑（如 $y=mx$ 與 $y=kx^2$）極限值不同，即證明極限**不存在 (DNE)**。即使所有直線路徑 $y=mx$ 極限相同，也不能證明極限存在！"
        },
        {
          en: "**Proving Limits (Uniform Radial/Polar Bound)**: To prove $\\lim_{(x,y)\\to(0,0)} f(x,y) = L$, convert to polar $x=r\\cos\\theta, y=r\\sin\\theta$ and establish a bound independent of $\\theta$: $$|f(r\\cos\\theta, r\\sin\\theta) - L| \\le K r^\\alpha \\xrightarrow{r\\to 0^+} 0 \\quad (K>0, \\alpha>0).$$ Equivalently, $|f(x,y)-L| \\le K(x^2+y^2)^{\\alpha/2}$ works for every approach.",
          zh: "**證明極限存在（極坐標一致夾擠）**：欲證 $\\lim_{(x,y)\\to(0,0)} f(x,y) = L$，代入極坐標 $x=r\\cos\\theta, y=r\\sin\\theta$ 並找與 $\\theta$ 無關的上界：$$|f(r\\cos\\theta, r\\sin\\theta) - L| \\le K r^\\alpha \\xrightarrow{r\\to 0^+} 0 \\quad (K>0, \\alpha>0)。$$ 不等式右端必須完全不含 $\\theta$（均勻收斂）。"
        },
        {
          en: "**Partial Derivatives from Definition & Clairaut**: At a boundary/piecewise point $(0,0)$, compute $f_x(0,0)=\\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$ and $f_y(0,0)=\\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k}$ directly from 1D limits. By **Clairaut's Theorem**, if $f_{xy}$ and $f_{yx}$ are continuous on an open disk around $P$, then $f_{xy}(P) = f_{yx}(P)$.",
          zh: "**用定義求偏導數與 Clairaut 定理**：在分段點 $(0,0)$，必須直接用單變數極限定義求 $f_x(0,0)=\\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$ 與 $f_y(0,0)=\\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k}$。若 $f_{xy}, f_{yx}$ 在某點附近連續，則混合偏導數相等（$f_{xy}=f_{yx}$）。"
        },
        {
          en: "**Differentiability vs. Continuity Hierarchy**: Existence of $f_x, f_y$ at $P$ does **NOT** imply continuity or differentiability! A function $f$ is **differentiable** at $(x_0, y_0)$ iff $f_x, f_y$ exist and the tangent-plane error vanishes faster than distance: $$\\lim_{(h,k)\\to(0,0)} \\frac{f(x_0+h, y_0+k) - f(x_0,y_0) - f_x(x_0,y_0)h - f_y(x_0,y_0)k}{\\sqrt{h^2 + k^2}} = 0.$$ Sufficient condition: **continuous** $f_x, f_y$ near $P$ $\\implies$ differentiable $\\implies$ continuous AND all directional derivatives exist.",
          zh: "**可微性與連續性階層關係**：偏導數 $f_x, f_y$ 存在**不保證**連續或可微！可微的充要條件是切平面線性逼近誤差比距離更快趨於零：$$\\lim_{(h,k)\\to(0,0)} \\frac{f(x_0+h, y_0+k) - f(x_0,y_0) - f_x h - f_y k}{\\sqrt{h^2 + k^2}} = 0。$$ 充分條件：一階偏導數在點附近**連續** $\\implies$ 可微 $\\implies$ 連續且所有方向導數存在。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 185" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Approach paths to origin and differentiability implication chain" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="185" rx="8" fill="#ffffff"/>
        <!-- Left: Approach paths -->
        <line x1="30" y1="95" x2="235" y2="95" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch3)"/>
        <line x1="132" y1="168" x2="132" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch3)"/>
        <text x="228" y="88" fill="#334155" font-size="11">x</text>
        <text x="138" y="26" fill="#334155" font-size="11">y</text>
        <line x1="55" y1="158" x2="210" y2="30" stroke="#2563eb" stroke-width="2"/>
        <text x="190" y="46" fill="#2563eb" font-size="11" font-weight="700">y = mx</text>
        <path d="M 62 24 Q 132 166 202 24" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="58" y="22" fill="#dc2626" font-size="11" font-weight="700">y = kx²</text>
        <circle cx="132" cy="95" r="4" fill="#0f172a"/>
        <text x="138" y="110" fill="#0f172a" font-size="10.5">(0,0)</text>

        <!-- Right: Implication Hierarchy -->
        <rect x="275" y="16" width="265" height="34" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="407" y="37" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700">Continuous partials f_x, f_y near P</text>
        <text x="407" y="64" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">⇓</text>
        <rect x="275" y="72" width="265" height="34" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
        <text x="407" y="93" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Differentiable at P (Tangent Plane)</text>
        <text x="407" y="120" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="700">⇓</text>
        <rect x="275" y="128" width="265" height="34" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
        <text x="407" y="149" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">Continuous at P  &amp;  D_u f = ∇f · u</text>
        <text x="407" y="177" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">Note: f_x, f_y existing alone ⇒ NOTHING!</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 3.1: Left — straight vs. parabolic paths to (0,0); Right — exact differentiability implication chain.",
        zh: "圖 3.1：左 — 沿直線與拋物線路徑逼近 (0,0)；右 — 偏導數連續、可微與連續之間的推論關係。"
      },
      methodSteps: [
        {
          en: "Compare degrees of numerator and denominator: if numerator degree $\\le$ denominator degree (or degrees match along $y=kx^m$), test paths to disprove the limit.",
          zh: "先比較分子與分母次數：若分子次數 $\\le$ 分母次數（或沿 $y=kx^m$ 可使次數相等），嘗試找不同路徑證明極限不存在。"
        },
        {
          en: "If numerator degree $>$ denominator degree, convert to polar $(r,\\theta)$ and factor out $r^\\alpha$ ($\\alpha>0$) while bounding trig factors by $1$.",
          zh: "若分子次數嚴格大於分母次數，改寫為極坐標 $(r,\\theta)$，提出 $r^\\alpha$（$\\alpha>0$）並用 $|\\cos\\theta|,|\\sin\\theta|\\le 1$ 夾擠至 $0$。"
        },
        {
          en: "At a piecewise split point $(0,0)$, NEVER differentiate the formula directly—apply the 1D limit definitions for $f_x(0,0)$ and $f_y(0,0)$.",
          zh: "在分段點 $(0,0)$ 處切勿直接對公式微分，務必使用一維極限定義計算 $f_x(0,0)$ 與 $f_y(0,0)$。"
        },
        {
          en: "Substitute $f_x(0,0), f_y(0,0)$ into the differentiability quotient $\\frac{f(h,k)-f(0,0)-f_x h - f_y k}{\\sqrt{h^2+k^2}}$ and test whether it converges to $0$ along all paths.",
          zh: "將偏導數代入可微性定義極限 $\\frac{f(h,k)-f(0,0)-f_x h - f_y k}{\\sqrt{h^2+k^2}}$，檢驗其是否對所有路徑皆趨近於 $0$。"
        }
      ],
      workedExample: {
        problem: {
          en: "Let $f(x,y) = \\frac{x^3}{x^2+y^2}$ for $(x,y)\\ne(0,0)$ and $f(0,0)=0$. Determine whether $f$ is (a) continuous at $(0,0)$, (b) has first partial derivatives at $(0,0)$, and (c) is differentiable at $(0,0)$.",
          zh: "設 $f(x,y) = \\frac{x^3}{x^2+y^2}$（當 $(x,y)\\ne(0,0)$）且 $f(0,0)=0$。判斷 $f$ 在 $(0,0)$ 處是否 (a) 連續、(b) 具有一階偏導數、(c) 可微。"
        },
        steps: [
          {
            en: "**(a) Continuity**: Switch to polar: $|f(r\\cos\\theta, r\\sin\\theta)| = \\left|\\frac{r^3\\cos^3\\theta}{r^2}\\right| = r|\\cos^3\\theta| \\le r \\to 0$ uniformly in $\\theta$ as $r\\to 0^+$. Since $\\lim_{(x,y)\\to(0,0)} f(x,y) = 0 = f(0,0)$, $f$ is **continuous** at $(0,0)$.",
            zh: "**(a) 連續性**：轉極坐標得 $|f(r\\cos\\theta, r\\sin\\theta)| = r|\\cos^3\\theta| \\le r \\to 0$（與 $\\theta$ 無關）。故 $\\lim_{(x,y)\\to(0,0)} f(x,y) = 0 = f(0,0)$，$f$ 在 $(0,0)$ **連續**。"
          },
          {
            en: "**(b) Partial derivatives**: $f_x(0,0) = \\lim_{h\\to 0} \\frac{f(h,0)-0}{h} = \\lim_{h\\to 0} \\frac{h^3/h^2}{h} = 1$, and $f_y(0,0) = \\lim_{k\\to 0} \\frac{f(0,k)-0}{k} = \\lim_{k\\to 0} \\frac{0}{k} = 0$. Both exist.",
            zh: "**(b) 偏導數**：由定義 $f_x(0,0) = \\lim_{h\\to 0} \\frac{h^3/h^2}{h} = 1$，$f_y(0,0) = \\lim_{k\\to 0} \\frac{0}{k} = 0$，兩者皆存在。"
          },
          {
            en: "**(c) Differentiability**: Evaluate $E(h,k) = \\frac{f(h,k) - 0 - 1\\cdot h - 0\\cdot k}{\\sqrt{h^2+k^2}} = \\frac{\\frac{h^3}{h^2+k^2} - h}{\\sqrt{h^2+k^2}} = \\frac{-h k^2}{(h^2+k^2)^{3/2}}$.",
            zh: "**(c) 可微性**：檢驗誤差商 $E(h,k) = \\frac{\\frac{h^3}{h^2+k^2} - h}{\\sqrt{h^2+k^2}} = \\frac{-h k^2}{(h^2+k^2)^{3/2}}$。"
          },
          {
            en: "Along $k = h$ ($h > 0$): $E(h,h) = \\frac{-h^3}{(2h^2)^{3/2}} = -\\frac{1}{2\\sqrt{2}} \\ne 0$, whereas along $k=0$, $E(h,0)=0$. Hence the limit is not $0$, so $f$ is **not differentiable** at $(0,0)$.",
            zh: "沿 $k=h$（$h>0$）趨近：$E(h,h) = -\\frac{1}{2\\sqrt{2}} \\ne 0$，但沿 $k=0$ 為 $0$。極限不為 $0$，因此 $f$ 在 $(0,0)$ **不可微**。"
          }
        ],
        answer: {
          en: "Continuous at $(0,0)$; $f_x(0,0)=1, f_y(0,0)=0$; **NOT differentiable** at $(0,0)$.",
          zh: "在 $(0,0)$ 連續；$f_x(0,0)=1, f_y(0,0)=0$；但在 $(0,0)$ **不可微**。"
        }
      },
      examTraps: [
        {
          en: "**Path agreement fallacy**: Showing $f(x,mx)\\to 0$ for every slope $m$ does NOT prove continuity—always check $y=kx^2$ or $x=ky^2$ when denominator powers are asymmetric (like $x^4+y^2$).",
          zh: "**路徑迷思**：對所有直線 $y=mx$ 極限為 $0$ 不代表極限存在！當分母次數不對稱（如 $x^4+y^2$）時，必須測試曲線 $y=kx^2$。"
        },
        {
          en: "**Using quotient rule at $(0,0)$**: Differentiating $\\frac{x^3}{x^2+y^2}$ via quotient rule gives $0/0$ at $(0,0)$—you MUST use the limit definition.",
          zh: "**在原點誤用除法法則**：對 $\\frac{x^3}{x^2+y^2}$ 直接求導在 $(0,0)$ 會變成 $0/0$，分段點一定要用極限定義。"
        },
        {
          en: "**Omitting $-f_x h - f_y k$ in differentiability test**: A continuous function with $f_x(0,0)=1$ must subtract $1\\cdot h$ in the numerator before dividing by $\\sqrt{h^2+k^2}$!",
          zh: "**漏減線性項**：若 $f_x(0,0)\\ne 0$，可微性定義分子必須減去 $f_x h + f_y k$，不能只寫 $f(h,k)/\\sqrt{h^2+k^2}$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 4: Gradients, Directional Derivatives, Chain Rule & Tangent Planes
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch4",
      title: {
        en: "4. Gradients, Directional Derivatives, Chain Rule & Tangent Planes",
        zh: "4. 梯度、方向導數、連鎖律與切平面"
      },
      subtitle: {
        en: "Normal Property of ∇F, Linear Approximation, Directional Rates & Implicit Differentiation",
        zh: "梯度的正交性、線性逼近、方向導數與隱函數微分"
      },
      concepts: [
        {
          en: "**Gradient Vector & Orthogonality**: For a differentiable function $F(x,y,z)$, $\\nabla F = \\langle F_x, F_y, F_z \\rangle$. Crucially, $\\nabla F(P)$ is **orthogonal (normal)** to the level surface $F(x,y,z)=c$ passing through $P$, and points in the direction of steepest ascent with maximum rate of increase $\\|\\nabla F(P)\\|$.",
          zh: "**梯度向量與正交性**：可微函數的梯度為 $\\nabla F = \\langle F_x, F_y, F_z \\rangle$。在正則點 $P$ 處，$\\nabla F(P)$ 必**垂直（正交）**於過 $P$ 點的等位面 $F(x,y,z)=c$，且指向函數增加最快的方向，最大變化率為 $\\|\\nabla F(P)\\|$。"
        },
        {
          en: "**Tangent Plane, Normal Line & Linear Approximation**: For a level surface $F(x,y,z)=c$ at $P(x_0,y_0,z_0)$ with $\\nabla F(P)\\ne\\mathbf{0}$, the tangent plane is $\\nabla F(P)\\cdot\\langle x-x_0, y-y_0, z-z_0\\rangle = 0$ and the normal line is $\\mathbf{r}(t) = \\mathbf{p}_0 + t\\nabla F(P)$. For a graph $z = f(x,y)$ at $(a,b)$, linear approximation is $$f(a+\\Delta x, b+\\Delta y) \\approx L(a+\\Delta x, b+\\Delta y) = f(a,b) + f_x(a,b)\\Delta x + f_y(a,b)\\Delta y.$$",
          zh: "**切平面、法線與線性逼近**：對等位面 $F(x,y,z)=c$ 在點 $P(x_0,y_0,z_0)$ 的切平面為 $\\nabla F(P)\\cdot\\langle x-x_0, y-y_0, z-z_0\\rangle = 0$，法線為 $\\mathbf{r}(t) = \\mathbf{p}_0 + t\\nabla F(P)$。對函數圖形 $z = f(x,y)$，在 $(a,b)$ 附近的線性逼近公式為 $$f(a+\\Delta x, b+\\Delta y) \\approx f(a,b) + f_x(a,b)\\Delta x + f_y(a,b)\\Delta y。$$"
        },
        {
          en: "**Directional Derivatives**: If $f$ is differentiable at $P$ and $\\mathbf{v} \\ne \\mathbf{0}$, the directional derivative in the direction of $\\mathbf{v}$ requires normalizing $\\mathbf{v}$ to a **unit vector** $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$: $$D_{\\mathbf{u}} f(P) = \\nabla f(P) \\cdot \\mathbf{u}.$$ Max rate $= \\|\\nabla f(P)\\|$ in direction $\\frac{\\nabla f(P)}{\\|\\nabla f(P)\\|}$; min rate $= -\\|\\nabla f(P)\\|$ in the opposite direction.",
          zh: "**方向導數**：若 $f$ 在 $P$ 可微且方向向量 $\\mathbf{v} \\ne \\mathbf{0}$，計算方向導數前必須先將 $\\mathbf{v}$ 正規化為**單位向量** $\\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|}$：$$D_{\\mathbf{u}} f(P) = \\nabla f(P) \\cdot \\mathbf{u}。$$ 最大變化率為 $\\|\\nabla f(P)\\|$（沿 $\\nabla f(P)$ 方向），最小變化率為 $-\\|\\nabla f(P)\\|$（反方向）。"
        },
        {
          en: "**Multivariable Chain Rule & Implicit Differentiation**: Along a curve $\\mathbf{r}(t) = \\langle x(t), y(t), z(t)\\rangle$, $\\frac{d}{dt}F(\\mathbf{r}(t)) = \\nabla F(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)$ (do NOT normalize $\\mathbf{r}'(t)$!). For an implicitly defined level curve $F(x,y)=c$, differentiating with respect to $x$ gives $F_x + F_y\\frac{dy}{dx}=0 \\implies \\frac{dy}{dx} = -\\frac{F_x}{F_y}$ ($F_y\\ne 0$). Similarly for $F(x,y,z)=c$, $\\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$ and $\\frac{\\partial z}{\\partial y} = -\\frac{F_y}{F_z}$.",
          zh: "**多變數連鎖律與隱函數微分**：沿運動曲線 $\\mathbf{r}(t)$ 的全導數為 $\\frac{d}{dt}F(\\mathbf{r}(t)) = \\nabla F(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)$（此處**不可**將 $\\mathbf{r}'(t)$ 單位化！）。對隱函數曲線 $F(x,y)=c$，斜率為 $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$；對曲面 $F(x,y,z)=c$，偏導數為 $\\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$ 與 $\\frac{\\partial z}{\\partial y} = -\\frac{F_y}{F_z}$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 185" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Gradient perpendicular to level surface and tangent plane" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <marker id="arr-m2011-ch4b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="185" rx="8" fill="#ffffff"/>
        <!-- Left: Level Surface + Tangent Plane + Gradient -->
        <ellipse cx="145" cy="128" rx="105" ry="38" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="2"/>
        <path d="M 40 128 Q 145 45 250 128" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="2"/>
        <polygon points="75,78 215,62 238,94 98,110" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="1.8"/>
        <circle cx="152" cy="85" r="4" fill="#0f172a"/>
        <text x="160" y="96" fill="#0f172a" font-size="11" font-weight="700">P(x₀,y₀,z₀)</text>
        <line x1="152" y1="85" x2="152" y2="20" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-m2011-ch4)"/>
        <text x="160" y="34" fill="#dc2626" font-size="11.5" font-weight="700">∇F(P) (Normal)</text>
        <text x="58" y="155" fill="#5b21b6" font-size="10.5" font-weight="700">Level Surface F(x,y,z) = c</text>

        <!-- Right: Directional vs Chain Rule -->
        <rect x="282" y="18" width="260" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="296" y="42" fill="#0f172a" font-size="11.5" font-weight="700">Rate Comparison (Crucial!):</text>
        <text x="296" y="68" fill="#2563eb" font-size="11" font-weight="700">1. Direction v (unit vector u = v/‖v‖):</text>
        <text x="306" y="88" fill="#0f172a" font-size="11">D_u f = ∇f(P) · (v / ‖v‖)</text>
        <text x="296" y="116" fill="#0d9488" font-size="11" font-weight="700">2. Moving particle r(t) (velocity r'(t)):</text>
        <text x="306" y="136" fill="#0f172a" font-size="11">df/dt = ∇f(r(t)) · r'(t)  (NO divide!)</text>
        <text x="296" y="156" fill="#dc2626" font-size="10">Max rate = ‖∇f‖ along +∇f</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 4.1: Left — ∇F(P) is normal to the level surface and tangent plane; Right — normalizing for D_u f vs. keeping r'(t) in the chain rule.",
        zh: "圖 4.1：左 — 梯度 ∇F(P) 垂直於等位面與切平面；右 — 方向導數需單位化，而沿曲線連鎖律不需除以 ‖r'(t)‖。"
      },
      methodSteps: [
        {
          en: "For a graph $z = f(x,y)$, either rewrite as $F(x,y,z) = f(x,y)-z = 0$ with normal $\\langle f_x, f_y, -1\\rangle$, or directly write $z - z_0 = f_x(x_0,y_0)(x-x_0) + f_y(x_0,y_0)(y-y_0)$.",
          zh: "求曲面 $z=f(x,y)$ 的切平面：可直接用 $z-z_0 = f_x(x-x_0)+f_y(y-y_0)$，或設 $F(x,y,z)=f(x,y)-z=0$ 得法向量 $\\langle f_x, f_y, -1\\rangle$。"
        },
        {
          en: "For a curve of intersection of two surfaces $F(x,y,z)=c_1$ and $G(x,y,z)=c_2$ at $P$: the tangent vector is $\\mathbf{v} = \\nabla F(P) \\times \\nabla G(P)$.",
          zh: "兩曲面 $F=c_1$ 與 $G=c_2$ 交線在 $P$ 點的切線方向向量為 $\\mathbf{v} = \\nabla F(P) \\times \\nabla G(P)$。"
        },
        {
          en: "For linear approximation near $(a,b)$: pick clean integer/rational $(a,b)$, compute $f(a,b), f_x(a,b), f_y(a,b)$, and substitute $\\Delta x = x-a, \\Delta y = y-b$ (keeping exact signs!).",
          zh: "線性逼近：選取鄰近容易手算的整數點 $(a,b)$，算出 $f(a,b), f_x(a,b), f_y(a,b)$，再代入有正負號的 $\\Delta x = x-a, \\Delta y = y-b$。"
        },
        {
          en: "When applying $D_{\\mathbf{u}}f$, ALWAYS check $\\|\\mathbf{v}\\|$; if $\\|\\mathbf{v}\\| \\ne 1$, divide by $\\|\\mathbf{v}\\|$ before taking the dot product with $\\nabla f$.",
          zh: "計算方向導數 $D_{\\mathbf{u}}f$ 時，務必檢查給定向量 $\\mathbf{v}$ 長度是否為 $1$，否則必須先除以 $\\|\\mathbf{v}\\|$ 再做點積。"
        }
      ],
      workedExample: {
        problem: {
          en: "Let $F(x,y,z) = x^2 + 2y^2 - z^2$ and consider the level surface $F(x,y,z) = 5$ at $P(2, 1, 1)$. Find (a) the tangent plane and normal line at $P$, and (b) the directional derivative $D_{\\mathbf{u}}F(P)$ in the direction of $\\mathbf{v} = \\langle 1, 2, 2 \\rangle$ and the maximum rate of increase at $P$.",
          zh: "設 $F(x,y,z) = x^2 + 2y^2 - z^2$，考慮等位面 $F(x,y,z)=5$ 上的點 $P(2, 1, 1)$。求 (a) 在 $P$ 點的切平面與法線方程式，以及 (b) 沿方向 $\\mathbf{v} = \\langle 1, 2, 2 \\rangle$ 的方向導數 $D_{\\mathbf{u}}F(P)$ 與最大變化率。"
        },
        steps: [
          {
            en: "Compute gradient: $\\nabla F(x,y,z) = \\langle 2x, 4y, -2z \\rangle$. At $P(2,1,1)$: $\\nabla F(2,1,1) = \\langle 4, 4, -2 \\rangle$.",
            zh: "計算梯度：$\\nabla F(x,y,z) = \\langle 2x, 4y, -2z \\rangle$，代入 $P(2,1,1)$ 得 $\\nabla F(2,1,1) = \\langle 4, 4, -2 \\rangle$。"
          },
          {
            en: "**(a) Tangent plane & normal line**: $4(x-2) + 4(y-1) - 2(z-1) = 0 \\implies 2x + 2y - z = 5$. Normal line: $\\mathbf{r}(t) = \\langle 2, 1, 1 \\rangle + t\\langle 4, 4, -2 \\rangle$ (or $\\langle 2+2t, 1+2t, 1-t\\rangle$).",
            zh: "**(a) 切平面與法線**：$4(x-2) + 4(y-1) - 2(z-1) = 0 \\implies 2x + 2y - z = 5$。法線參數式：$\\mathbf{r}(t) = \\langle 2, 1, 1 \\rangle + t\\langle 4, 4, -2 \\rangle$。"
          },
          {
            en: "**(b) Directional derivative**: Normalize $\\mathbf{v}$: $\\|\\mathbf{v}\\| = \\sqrt{1^2+2^2+2^2} = 3$, so $\\mathbf{u} = \\langle \\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3} \\rangle$. Thus $D_{\\mathbf{u}}F(P) = \\langle 4, 4, -2 \\rangle \\cdot \\langle \\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3} \\rangle = \\frac{4 + 8 - 4}{3} = \\frac{8}{3}$.",
            zh: "**(b) 方向導數**：先將 $\\mathbf{v}$ 單位化，因 $\\|\\mathbf{v}\\| = \\sqrt{1+4+4}=3$，故 $\\mathbf{u} = \\langle \\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3} \\rangle$。$D_{\\mathbf{u}}F(P) = \\langle 4, 4, -2 \\rangle \\cdot \\langle \\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3} \\rangle = \\frac{8}{3}$。"
          },
          {
            en: "Maximum rate of increase $= \\|\\nabla F(P)\\| = \\sqrt{4^2 + 4^2 + (-2)^2} = \\sqrt{36} = 6$.",
            zh: "最大增加率為 $\\|\\nabla F(P)\\| = \\sqrt{16+16+4} = \\sqrt{36} = 6$。"
          }
        ],
        answer: {
          en: "(a) Tangent plane $2x+2y-z=5$, normal line $\\langle 2+4t, 1+4t, 1-2t\\rangle$; (b) $D_{\\mathbf{u}}F(P) = \\frac{8}{3}$, max rate $= 6$.",
          zh: "(a) 切平面 $2x+2y-z=5$，法線 $\\langle 2+4t, 1+4t, 1-2t\\rangle$；(b) $D_{\\mathbf{u}}F(P) = \\frac{8}{3}$，最大變化率 $= 6$。"
        }
      },
      examTraps: [
        {
          en: "**Forgetting to normalize $\\mathbf{v}$**: Taking $\\nabla f \\cdot \\mathbf{v}$ instead of $\\nabla f \\cdot (\\mathbf{v}/\\|\\mathbf{v}\\|)$ is one of the most common 2-mark deductions.",
          zh: "**忘記把方向向量單位化**：計算 $D_{\\mathbf{u}}f$ 時直接做 $\\nabla f \\cdot \\mathbf{v}$ 而沒除以 $\\|\\mathbf{v}\\|$ 是極常見的扣分點。"
        },
        {
          en: "**Sign flip in tangent plane**: For $z = f(x,y)$, moving $z$ to the left gives $f_x x + f_y y - z = c$, NOT $+z$!",
          zh: "**切平面法向量 $z$ 分量正負號錯誤**：由 $z=f(x,y)$ 移項可得法向量為 $\\langle f_x, f_y, -1 \\rangle$，不可寫成 $+1$。"
        },
        {
          en: "**Normalizing $\\mathbf{r}'(t)$ in Chain Rule**: When asked for $\\frac{dT}{dt}$ of temperature along a path $\\mathbf{r}(t)$, speed $\\|\\mathbf{r}'(t)\\|$ matters! Use $\\nabla T\\cdot\\mathbf{r}'(t)$, NOT $\\nabla T\\cdot\\mathbf{T}$.",
          zh: "**連鎖律誤將速度單位化**：問沿路徑 $\\mathbf{r}(t)$ 對時間 $t$ 的變化率 $\\frac{dT}{dt}$ 時，應算 $\\nabla T \\cdot \\mathbf{r}'(t)$，速率會影響結果，不可除以 $\\|\\mathbf{r}'(t)\\|$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 5: Local & Absolute Extrema & Lagrange Multipliers
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch5",
      title: {
        en: "5. Local & Absolute Extrema & Lagrange Multipliers",
        zh: "5. 局部極值、絕對極值與 Lagrange 乘數法"
      },
      subtitle: {
        en: "Hessian Second Derivative Test, Closed Bounded Domains & Constrained Optimization",
        zh: "二階偏導數判別式（Hessian）、閉有界區域邊界搜尋與限制極值"
      },
      concepts: [
        {
          en: "**Interior Critical Points & Second Derivative Test**: For a $C^2$ function $f(x,y)$, critical points satisfy $f_x = 0$ and $f_y = 0$. Define the Hessian determinant $D = f_{xx} f_{yy} - (f_{xy})^2$ at each critical point: (1) $D > 0, f_{xx} > 0 \\implies$ **local minimum**; (2) $D > 0, f_{xx} < 0 \\implies$ **local maximum**; (3) $D < 0 \\implies$ **saddle point**; (4) $D = 0 \\implies$ **test inconclusive** (inspect $f$ directly).",
          zh: "**內部臨界點與二階導數檢驗**：對 $C^2$ 函數 $f(x,y)$，臨界點滿足 $f_x = 0$ 且 $f_y = 0$。計算判別式 $D = f_{xx} f_{yy} - (f_{xy})^2$：(1) $D > 0, f_{xx} > 0 \\implies$ **極小值**；(2) $D > 0, f_{xx} < 0 \\implies$ **極大值**；(3) $D < 0 \\implies$ **鞍點**；(4) $D = 0 \\implies$ **無法判斷**（需直接分析函數值變化）。"
        },
        {
          en: "**Extreme Value Theorem on Closed Bounded Domains**: Any continuous function $f(x,y)$ on a closed, bounded set $R$ attains both an absolute maximum and an absolute minimum on $R$. The Second Derivative Test ONLY classifies local interior points—you **must** check: (1) interior critical points inside $R$, (2) 1D critical points along every boundary curve/segment, AND (3) all corner vertices/endpoints.",
          zh: "**閉有界區域上的絕對極值（極值定理）**：連續函數在閉且有界區域 $R$ 上必有絕對極大與極小值。二階導數檢驗僅用於內部點；求絕對極值**必須**檢查：(1) 嚴格在 $R$ 內部的臨界點，(2) 各條邊界曲線上的單變數極值點，以及 (3) 所有邊界轉角端點。"
        },
        {
          en: "**Lagrange Multipliers**: To optimize $f(x,y,z)$ subject to a smooth constraint $g(x,y,z)=c$ (with $\\nabla g\\ne\\mathbf{0}$), extrema occur where level surfaces of $f$ and $g$ are tangent, i.e., $$\\nabla f(x,y,z) = \\lambda \\nabla g(x,y,z) \\quad \\text{and} \\quad g(x,y,z) = c.$$ Solve the system by factoring rather than dividing by variables that could equal $0$.",
          zh: "**Lagrange 乘數法**：在光滑限制條件 $g(x,y,z)=c$（$\\nabla g\\ne\\mathbf{0}$）下求 $f$ 之極值，極值點出現在等位面相切處：$$\\nabla f(x,y,z) = \\lambda \\nabla g(x,y,z) \\quad \\text{且} \\quad g(x,y,z) = c。$$ 解聯立方程式時應使用因式分解，避免同除以可能為 $0$ 的變數。"
        },
        {
          en: "**Combining Interior + Lagrange on Disks**: When optimizing on a closed disk $x^2 + y^2 \\le R^2$ or solid ball $x^2+y^2+z^2 \\le R^2$, solve $\\nabla f = \\mathbf{0}$ for the **interior** ($< R^2$) and use either Lagrange multipliers OR direct substitution ($y^2 = R^2 - x^2$) for the **boundary** ($= R^2$), then compare all $f$-values in one table.",
          zh: "**圓盤/球體區域的整合策略**：在閉圓盤 $x^2+y^2 \\le R^2$ 上求極值時，內部（$< R^2$）用 $\\nabla f = \\mathbf{0}$ 找臨界點，圓周邊界（$= R^2$）可用 Lagrange 乘數法或直接代換（如 $y^2 = R^2 - x^2$）求候選點，最後將所有候選點代入 $f$ 比大小。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 185" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Lagrange multiplier tangency and closed triangle boundary search" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="185" rx="8" fill="#ffffff"/>
        <!-- Left: Closed Triangle Search -->
        <polygon points="45,150 225,150 45,35" fill="rgba(124,58,237,0.12)" stroke="#7c3aed" stroke-width="2.2"/>
        <circle cx="45" cy="150" r="4" fill="#dc2626"/>
        <circle cx="225" cy="150" r="4" fill="#dc2626"/>
        <circle cx="45" cy="35" r="4" fill="#dc2626"/>
        <circle cx="95" cy="115" r="4" fill="#2563eb"/>
        <text x="102" y="118" fill="#2563eb" font-size="10.5" font-weight="700">Interior ∇f=0</text>
        <circle cx="135" cy="92" r="4" fill="#0d9488"/>
        <text x="143" y="88" fill="#0d9488" font-size="10.5" font-weight="700">Edge 1D critical</text>
        <text x="54" y="34" fill="#dc2626" font-size="10.5" font-weight="700">Corners (Vertices)</text>
        <text x="45" y="172" fill="#334155" font-size="10.5">Closed Region R: Interior + Edges + Corners</text>

        <!-- Right: Lagrange Tangency -->
        <circle cx="360" cy="92" r="48" fill="rgba(13,148,136,0.08)" stroke="#0d9488" stroke-width="2.2"/>
        <ellipse cx="445" cy="92" rx="37" ry="26" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3"/>
        <ellipse cx="445" cy="92" rx="64" ry="44" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4,3"/>
        <circle cx="408" cy="92" r="4.5" fill="#dc2626"/>
        <line x1="408" y1="92" x2="452" y2="92" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2011-ch5)"/>
        <text x="412" y="82" fill="#dc2626" font-size="11" font-weight="700">∇f = λ∇g</text>
        <text x="315" y="156" fill="#0d9488" font-size="10.5" font-weight="700">g(x,y) = c</text>
        <text x="415" y="42" fill="#2563eb" font-size="10.5" font-weight="700">f(x,y) = k</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 5.1: Left — 3 candidate sources on a closed bounded domain; Right — Lagrange tangency condition ∇f = λ∇g.",
        zh: "圖 5.1：左 — 閉區域絕對極值的三類候選點（內部、邊界極值、頂點）；右 — Lagrange 乘數的幾何相切意義。"
      },
      methodSteps: [
        {
          en: "Solve $f_x=0$ and $f_y=0$ simultaneously (factor carefully so you don't drop roots like $x=0$).",
          zh: "聯立求解 $f_x=0$ 與 $f_y=0$（盡量用因式分解，避免誤刪 $x=0$ 等解）。"
        },
        {
          en: "For local classification: compute $D = f_{xx}f_{yy} - f_{xy}^2$ at every critical point; discard points outside $R$ when doing bounded-domain absolute extrema.",
          zh: "局部極值分類：對每個臨界點計算 $D = f_{xx}f_{yy} - f_{xy}^2$；若求有界區域的絕對極值，需剔除落在 $R$ 之外的點。"
        },
        {
          en: "Restrict $f$ to each boundary piece (e.g., $y=0$, $x=0$, $y=4-x$, or $x^2+y^2=R^2$) to reduce to 1D calculus or Lagrange multipliers; record all boundary stationary points AND endpoints.",
          zh: "將 $f$ 限制在每段邊界上（化為單變數函數或使用 Lagrange 乘數法），記錄所有邊界駐點與端點/頂點。"
        },
        {
          en: "Evaluate $f(x,y)$ at every collected candidate in a clean list; the largest value is the absolute max and the smallest is the absolute min.",
          zh: "將所有候選點（內部＋邊界駐點＋頂點）代入原函數 $f(x,y)$ 比較數值，最大者為絕對極大，最小者為絕對極小。"
        }
      ],
      workedExample: {
        problem: {
          en: "Find the absolute maximum and absolute minimum values of $f(x,y) = x + 2y$ on the closed disk $D = \\{(x,y) : x^2 + y^2 \\le 5\\}$.",
          zh: "求函數 $f(x,y) = x + 2y$ 在閉圓盤 $D = \\{(x,y) : x^2 + y^2 \\le 5\\}$ 上的絕對極大值與絕對極小值。"
        },
        steps: [
          {
            en: "**Interior ($x^2+y^2 < 5$)**: Compute $\\nabla f = \\langle 1, 2 \\rangle \\ne \\langle 0, 0 \\rangle$. There are **no interior critical points**.",
            zh: "**內部檢查（$x^2+y^2 < 5$）**：梯度 $\\nabla f = \\langle 1, 2 \\rangle \\ne \\langle 0, 0 \\rangle$，故內部無臨界點。"
          },
          {
            en: "**Boundary ($g(x,y) = x^2+y^2 = 5$)**: Apply Lagrange multipliers $\\nabla f = \\lambda \\nabla g$: $1 = 2\\lambda x$ and $2 = 2\\lambda y$. Since $1\\ne 0$, $\\lambda \\ne 0$, giving $x = \\frac{1}{2\\lambda}$ and $y = \\frac{1}{\\lambda}$.",
            zh: "**圓周邊界（$g(x,y)=x^2+y^2=5$）**：列 Lagrange 方程組 $\\nabla f = \\lambda\\nabla g$：$1 = 2\\lambda x$ 且 $2 = 2\\lambda y$。因 $\\lambda\\ne 0$，得 $x = \\frac{1}{2\\lambda}$，$y = \\frac{1}{\\lambda}$。"
          },
          {
            en: "Substitute into $x^2+y^2=5$: $\\frac{1}{4\\lambda^2} + \\frac{1}{\\lambda^2} = 5 \\implies \\frac{5}{4\\lambda^2} = 5 \\implies \\lambda^2 = \\frac{1}{4} \\implies \\lambda = \\pm\\frac{1}{2}$.",
            zh: "代入限制條件 $x^2+y^2=5$：$\\frac{1}{4\\lambda^2} + \\frac{1}{\\lambda^2} = 5 \\implies \\frac{5}{4\\lambda^2} = 5 \\implies \\lambda = \\pm\\frac{1}{2}$。"
          },
          {
            en: "Evaluate candidates: $\\lambda = +\\frac{1}{2} \\implies (1, 2)$ with $f(1,2) = 1 + 4 = 5$; $\\lambda = -\\frac{1}{2} \\implies (-1, -2)$ with $f(-1,-2) = -1 - 4 = -5$.",
            zh: "代入比較：當 $\\lambda = +\\frac{1}{2}$ 得 $(1,2)$，$f(1,2)=5$；當 $\\lambda = -\\frac{1}{2}$ 得 $(-1,-2)$，$f(-1,-2)=-5$。"
          }
        ],
        answer: {
          en: "Absolute maximum $= 5$ at $(1, 2)$; absolute minimum $= -5$ at $(-1, -2)$.",
          zh: "絕對極大值為 $5$（在 $(1,2)$ 取得）；絕對極小值為 $-5$（在 $(-1,-2)$ 取得）。"
        }
      },
      examTraps: [
        {
          en: "**Dividing by a variable in Lagrange**: From $2x = 2\\lambda x$, canceling $x$ loses the valid branch $x = 0$! Always rewrite as $2x(1-\\lambda)=0$.",
          zh: "**在 Lagrange 方程組中任意消去變數**：由 $2x = 2\\lambda x$ 直接約掉 $x$ 會漏掉 $x=0$ 的解，務必改寫為 $2x(1-\\lambda)=0$ 因式分解。"
        },
        {
          en: "**Skipping interior check on $\\le$ regions**: Lagrange multipliers only scan the boundary $g(x,y)=c$, never the interior $g(x,y)<c$.",
          zh: "**在閉圓盤漏檢內部**：Lagrange 乘數法只負責邊界 $g=c$，區域內部 $g<c$ 仍須檢查 $\\nabla f=\\mathbf{0}$。"
        },
        {
          en: "**Ignoring corners of a polygon**: Boundary derivatives find smooth extrema along edges, but sharp corners (vertices) often hold the absolute max/min!",
          zh: "**忘記檢查多邊形頂點**：沿邊界微分只找得到邊界內部駐點，絕對極值常出現在角落頂點上。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 6: Multiple Integrals, Order Reversal, Jacobians, Cylindrical/Spherical & Surface Area
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch6",
      title: {
        en: "6. Multiple Integrals, Coordinate Changes & Surface Area",
        zh: "6. 多重積分、坐標變換與曲面面積"
      },
      subtitle: {
        en: "Order Reversal, Polar/Cylindrical/Spherical Coordinates, Jacobians & dS",
        zh: "積分次序交換、極/柱/球坐標、Jacobian 行列式與曲面面積元素"
      },
      concepts: [
        {
          en: "**Region Sketching & Order Reversal**: When an inner integral has no elementary antiderivative (e.g., $\\int e^{x^2}\\,dx$ or $\\int \\cos(x^3)\\,dx$), read the inequalities of the bounds, **sketch $D$**, locate intersections, and reslice in the opposite direction ($dx\\,dy \\leftrightarrow dy\\,dx$). Split into two integrals if a boundary formula changes.",
          zh: "**畫出積分區域並交換次序**：當內層積分沒有初等反導函數（如 $\\int e^{x^2}\\,dx$ 或 $\\int \\cos(x^3)\\,dx$）時，由上下限寫出不等式並**畫出區域 $D$**，找出交點後改用另一個方向切割（$dx\\,dy \\leftrightarrow dy\\,dx$），必要時拆成兩塊積分。"
        },
        {
          en: "**General Change of Variables (Jacobian)**: Under an invertible smooth map $(u,v)\\mapsto(x,y)$ sending $R^*$ to $R$, $$\\iint_R f(x,y)\\,dA = \\iint_{R^*} f(x(u,v), y(u,v))\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\,du\\,dv,$$ where $\\frac{\\partial(x,y)}{\\partial(u,v)} = x_u y_v - x_v y_u$. If $u(x,y), v(x,y)$ are given directly, use the reciprocal $\\frac{\\partial(x,y)}{\\partial(u,v)} = \\left(\\frac{\\partial(u,v)}{\\partial(x,y)}\\right)^{-1}$.",
          zh: "**一般變數變換（Jacobian）**：設平滑可逆變換 $(u,v)\\mapsto(x,y)$ 將 $R^*$ 映至 $R$，則 $$\\iint_R f(x,y)\\,dA = \\iint_{R^*} f(x(u,v), y(u,v))\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|\\,du\\,dv。$$ 若題目直接給定 $u(x,y), v(x,y)$，可用倒數關係 $\\frac{\\partial(x,y)}{\\partial(u,v)} = \\left(\\frac{\\partial(u,v)}{\\partial(x,y)}\\right)^{-1}$ 快速計算。"
        },
        {
          en: "**Polar, Cylindrical & Spherical Volume Elements**: Always include the geometric stretching factor! **Polar**: $dA = r\\,dr\\,d\\theta$. **Cylindrical**: $dV = r\\,dz\\,dr\\,d\\theta$ (best for cylinders $r=a$, paraboloids $z=r^2$, cones $z=cr$). **Spherical**: $x=\\rho\\sin\\phi\\cos\\theta$, $y=\\rho\\sin\\phi\\sin\\theta$, $z=\\rho\\cos\\phi$, $dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$ with $0\\le\\phi\\le\\pi$ from the $+z$-axis (cones are $\\phi=\\text{const}$; horizontal planes $z=h$ are $\\rho=h\\sec\\phi$).",
          zh: "**極坐標、柱坐標與球坐標體積元素**：務必記得乘上 Jacobian 因子！**極坐標**：$dA = r\\,dr\\,d\\theta$；**柱坐標**：$dV = r\\,dz\\,dr\\,d\\theta$（適合圓柱、拋物面 $z=r^2$、圓錐 $z=cr$）；**球坐標**：$x=\\rho\\sin\\phi\\cos\\theta, y=\\rho\\sin\\phi\\sin\\theta, z=\\rho\\cos\\phi$，$dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$，其中 $\\phi\\in[0,\\pi]$ 為與 $+z$ 軸夾角（圓錐為 $\\phi=\\text{常數}$，水平面 $z=h$ 為 $\\rho=h\\sec\\phi$）。"
        },
        {
          en: "**Surface Area**: For a graph $z = f(x,y)$ over a base projection $D$, $dS = \\sqrt{1 + f_x^2 + f_y^2}\\,dx\\,dy$ (if converting $D$ to polar, multiply by $r$ as well: $\\sqrt{1+f_x^2+f_y^2}\\,r\\,dr\\,d\\theta$). For a regular parametric surface $\\mathbf{r}(u,v)$, $dS = \\|\\mathbf{r}_u \\times \\mathbf{r}_v\\|\\,du\\,dv$.",
          zh: "**曲面面積**：若曲面為函數圖形 $z = f(x,y)$ 投影至底面區域 $D$，面積元素為 $dS = \\sqrt{1 + f_x^2 + f_y^2}\\,dx\\,dy$（若底面 $D$ 改用極坐標，還須再乘 $r$！）。若曲面以參數式 $\\mathbf{r}(u,v)$ 給出，則 $dS = \\|\\mathbf{r}_u \\times \\mathbf{r}_v\\|\\,du\\,dv$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 195" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Double integral order reversal and spherical coordinates geometry" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="195" rx="8" fill="#ffffff"/>
        <!-- Left: Order Reversal -->
        <line x1="32" y1="152" x2="230" y2="152" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch6)"/>
        <line x1="52" y1="170" x2="52" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch6)"/>
        <polygon points="52,152 185,35 185,152" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2"/>
        <line x1="52" y1="88" x2="185" y2="88" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
        <text x="115" y="78" fill="#dc2626" font-size="10.5" font-weight="700">dx first: y ≤ x ≤ 1</text>
        <line x1="128" y1="152" x2="128" y2="85" stroke="#2563eb" stroke-width="2"/>
        <text x="86" y="138" fill="#2563eb" font-size="10.5" font-weight="700">dy first: 0 ≤ y ≤ x</text>
        <text x="188" y="38" fill="#0f172a" font-size="10.5" font-weight="700">(1,1)</text>
        <text x="35" y="182" fill="#334155" font-size="10.5">Sketch D before swapping limits!</text>

        <!-- Right: Spherical Coordinates -->
        <line x1="365" y1="138" x2="365" y2="20" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch6)"/>
        <line x1="365" y1="138" x2="495" y2="138" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch6)"/>
        <line x1="365" y1="138" x2="295" y2="178" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-ch6)"/>
        <text x="372" y="26" fill="#334155" font-size="11">z</text>
        <text x="498" y="142" fill="#334155" font-size="11">y</text>
        <text x="285" y="182" fill="#334155" font-size="11">x</text>
        <line x1="365" y1="138" x2="440" y2="55" stroke="#2563eb" stroke-width="2.4"/>
        <circle cx="440" cy="55" r="4" fill="#2563eb"/>
        <line x1="440" y1="55" x2="440" y2="155" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="365" y1="138" x2="440" y2="155" stroke="#0d9488" stroke-width="2"/>
        <path d="M 365 102 A 36 36 0 0 1 391 110" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="374" y="96" fill="#dc2626" font-size="11.5" font-weight="700">φ</text>
        <text x="392" y="84" fill="#2563eb" font-size="11.5" font-weight="700">ρ</text>
        <text x="380" y="162" fill="#0d9488" font-size="11.5" font-weight="700">θ</text>
        <text x="450" y="55" fill="#0f172a" font-size="10.5" font-weight="700">z = ρ cos φ</text>
        <text x="450" y="72" fill="#0f172a" font-size="10.5" font-weight="700">r = ρ sin φ</text>
        <text x="415" y="182" fill="#7c3aed" font-size="10.5" font-weight="700">dV = ρ² sin φ dρ dφ dθ</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 6.1: Left — slicing a region horizontally vs. vertically; Right — spherical coordinates (ρ, φ, θ) and dV = ρ² sin φ dρ dφ dθ.",
        zh: "圖 6.1：左 — 水平與垂直切片對應不同積分次序；右 — 球坐標幾何意義與體積元素 ρ² sin φ dρ dφ dθ。"
      },
      methodSteps: [
        {
          en: "For order reversal: write out outer bounds $a\\le y\\le b$ and inner bounds $g_1(y)\\le x\\le g_2(y)$, plot all boundary curves, find vertices, and slice vertically $c\\le x\\le d$, $h_1(x)\\le y\\le h_2(x)$.",
          zh: "積分交換次序：先將上下限轉成不等式，畫出所有邊界曲線與交點，再改用另一方向切片讀出新上下限。"
        },
        {
          en: "For polar/cylindrical: project the solid onto the $xy$-plane to find $(r,\\theta)$ bounds, and set $z_{\\text{bottom}}(r,\\theta) \\le z \\le z_{\\text{top}}(r,\\theta)$.",
          zh: "柱坐標設定：先找立體在 $xy$ 平面的投影區域定出 $(r,\\theta)$ 範圍，再由下曲面寫到上曲面 $z_{\\text{bottom}}\\le z\\le z_{\\text{top}}$。"
        },
        {
          en: "For spherical: trace rays outward from the origin $(0,0,0)$ to find $\\rho_{\\min}(\\phi,\\theta)\\le\\rho\\le\\rho_{\\max}(\\phi,\\theta)$, then find the cone/polar angle range $\\phi \\in [\\phi_1, \\phi_2]\\subseteq [0,\\pi]$.",
          zh: "球坐標設定：從原點發射射線決定徑向範圍 $\\rho_{\\min}\\le\\rho\\le\\rho_{\\max}$，再由 $+z$ 軸向下量測極角範圍 $\\phi \\in [\\phi_1, \\phi_2]\\subseteq [0,\\pi]$。"
        },
        {
          en: "For ellipsoids/parallelograms: use linear scaling $u=x/a, v=y/b$ or $u=ax+by, v=cx+dy$, multiply by $|J|$, and integrate over the simple unit disk or rectangle.",
          zh: "橢圓或平行四邊形區域：令線性變換將邊界化為單位圓盤或矩形，切記乘上絕對 Jacobian 行列式 $|J|$。"
        }
      ],
      workedExample: {
        problem: {
          en: "Evaluate $I = \\int_0^2 \\int_{y/2}^1 e^{x^2}\\,dx\\,dy$ by sketching the region and reversing the order of integration.",
          zh: "畫出積分區域並交換積分次序，計算 $I = \\int_0^2 \\int_{y/2}^1 e^{x^2}\\,dx\\,dy$。"
        },
        steps: [
          {
            en: "Read inequalities from original integral: $0 \\le y \\le 2$ and $\\frac{y}{2} \\le x \\le 1$. The bounding curves are $x = y/2$ (i.e. $y = 2x$), $x = 1$, and $y = 0$.",
            zh: "由原積分寫出區域不等式：$0 \\le y \\le 2$ 且 $\\frac{y}{2} \\le x \\le 1$，邊界為直線 $y = 2x$、$x = 1$ 與 $y = 0$。"
          },
          {
            en: "This is a triangle with vertices $(0,0)$, $(1,0)$, and $(1,2)$. Reslicing vertically gives $0 \\le x \\le 1$ and $0 \\le y \\le 2x$.",
            zh: "該區域為頂點 $(0,0), (1,0), (1,2)$ 的三角形。改為垂直切片（先積 $y$ 再積 $x$）：$0 \\le x \\le 1$，$0 \\le y \\le 2x$。"
          },
          {
            en: "Integrate with respect to $y$: $I = \\int_0^1 \\int_0^{2x} e^{x^2}\\,dy\\,dx = \\int_0^1 \\left[y e^{x^2}\\right]_{y=0}^{y=2x}\\,dx = \\int_0^1 2x e^{x^2}\\,dx$.",
            zh: "先對 $y$ 積分：$I = \\int_0^1 \\int_0^{2x} e^{x^2}\\,dy\\,dx = \\int_0^1 2x e^{x^2}\\,dx$。"
          },
          {
            en: "Substitute $u = x^2$ ($du = 2x\\,dx$): $I = \\left[e^{x^2}\\right]_0^1 = e^1 - e^0 = e - 1$.",
            zh: "令 $u = x^2$（$du = 2x\\,dx$）：$I = \\left[e^{x^2}\\right]_0^1 = e - 1$。"
          }
        ],
        answer: {
          en: "$I = e - 1$",
          zh: "重積分值 $I = e - 1$。"
        }
      },
      examTraps: [
        {
          en: "**Forgetting the Jacobian factor**: Dropping $r$ in polar/cylindrical, $\\rho^2\\sin\\phi$ in spherical, or $|\\partial(x,y)/\\partial(u,v)|$ in change of variables.",
          zh: "**忘記乘上 Jacobian 因子**：極/柱坐標漏寫 $r$、球坐標漏寫 $\\rho^2\\sin\\phi$、或一般變數變換漏乘 $|J|$。"
        },
        {
          en: "**Wrong spherical $\\phi$ range**: $\\phi$ goes from $0$ ($+z$-axis) to $\\pi$ ($-z$-axis), NEVER $0$ to $2\\pi$! Only $\\theta$ goes $0$ to $2\\pi$.",
          zh: "**球坐標 $\\phi$ 範圍寫錯**：$\\phi$ 僅從 $0$（$+z$ 軸）到 $\\pi$（$-z$ 軸），絕不是 $0$ 到 $2\\pi$；只有 $\\theta$ 才是 $0$ 到 $2\\pi$。"
        },
        {
          en: "**Double-factoring surface area in polar**: For $z = f(x,y)$ over a disk, $dS = \\sqrt{1+f_x^2+f_y^2}\\,r\\,dr\\,d\\theta$ needs BOTH the slope factor and $r$.",
          zh: "**極坐標曲面面積漏乘 $r$**：在極坐標底面上算曲面面積時，$dS = \\sqrt{1+f_x^2+f_y^2}\\,r\\,dr\\,d\\theta$ 同時需要斜率因子與 $r$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // Chapter 7: Line Integrals, Conservative Fields & Green's Theorem
    // ------------------------------------------------------------------------
    {
      id: "m2011-ch7",
      title: {
        en: "7. Line Integrals, Conservative Fields & Green's Theorem",
        zh: "7. 線積分、保守向量場與 Green 定理"
      },
      subtitle: {
        en: "Scalar vs. Work Integrals, Potential Recovery, Orientation, Holes & 3D Flux Overview",
        zh: "純量線積分與功、位能函數還原、定向、奇點孔洞與三維通量概覽"
      },
      concepts: [
        {
          en: "**Scalar vs. Work Line Integrals**: Along a smooth curve $\\mathbf{r}(t)$ ($a\\le t\\le b$), a scalar line integral weights arc length: $\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t))\\|\\mathbf{r}'(t)\\|\\,dt$ (**unchanged** if $C$ is reversed). A vector work integral weights oriented displacement: $\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt$ (**negated** if $C$ is reversed).",
          zh: "**純量線積分與向量功線積分之別**：純量線積分 $\\int_C f\\,ds = \\int_a^b f(\\mathbf{r}(t))\\|\\mathbf{r}'(t)\\|\\,dt$ 以弧長加權（路徑反向**不變號**）；功的線積分 $\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt$ 具方向性（路徑反向**變號**）。"
        },
        {
          en: "**Conservative Fields & Potential Recovery**: $\\mathbf{F}$ is conservative if $\\mathbf{F} = \\nabla\\Phi$ on its domain; then $\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\Phi(B) - \\Phi(A)$ (path independent, and $0$ on closed loops). Necessary condition on an open domain: $P_y = Q_x$ (2D), plus $P_z = R_x$ and $Q_z = R_y$ (3D, i.e., $\\nabla\\times\\mathbf{F}=\\mathbf{0}$). This is **sufficient** when the domain is **simply connected** (no holes). To recover $\\Phi$: integrate $\\Phi_x = P$ to get $\\int P\\,dx + h(y,z)$, then differentiate wrt $y,z$ to match $Q, R$.",
          zh: "**保守場判別與位能還原**：若 $\\mathbf{F}=\\nabla\\Phi$，則線積分僅與端點有關：$\\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\Phi(B) - \\Phi(A)$。必要條件（亦在**單連通區域**為充分條件）：$P_y=Q_x$（二維），三維再加上 $P_z=R_x, Q_z=R_y$（即 $\\nabla\\times\\mathbf{F}=\\mathbf{0}$）。還原位能 $\\Phi$ 時，先對 $P$ 積分保留未知函數 $h(y,z)$，再對 $y,z$ 偏微並與 $Q,R$ 比對。"
        },
        {
          en: "**Green's Theorem & Closing Open Arcs**: For a bounded planar region $D$ with **positively oriented** boundary $\\partial D$ (region on your left: outer boundary CCW, inner holes CW) where $P,Q$ are $C^1$ on $D$, $$\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)\\,dA.$$ Special cases: $\\text{Area}(D) = \\frac{1}{2}\\oint_{\\partial D} (x\\,dy - y\\,dx)$. For an **open** arc $C$, add a straight closing segment $L$ so $C\\cup L$ is closed, apply Green's Theorem, and subtract $\\int_L$.",
          zh: "**Green 定理與封閉開放曲線**：設 $D$ 為有界平面區域且邊界 $\\partial D$ 取**正向定向**（區域恆在左側：外邊界逆時針，內孔洞順時針），則 $$\\oint_{\\partial D} (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)\\,dA。$$ 面積公式：$\\text{Area}(D) = \\frac{1}{2}\\oint_{\\partial D}(x\\,dy - y\\,dx)$。若 $C$ 為開放曲線，可補上一條直線段 $L$ 使其封閉，套用 Green 定理後再減去 $\\int_L$。"
        },
        {
          en: "**Singularities (Holes) & 3D Flux Overview**: If $\\mathbf{F}$ has a singularity inside $C$ (e.g., $\\frac{-y\\,dx+x\\,dy}{x^2+y^2}$ at $(0,0)$), you CANNOT apply Green's Theorem on the filled disk! Instead, cut out a small circle $C_\\varepsilon$ around the singularity and apply Green's Theorem on the **annulus** between $C$ (CCW) and $C_\\varepsilon$ (CW). In 3D: **Divergence Theorem** $\\iint_{\\partial V} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV$ (outward normal); **Stokes' Theorem** $\\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}\\,dS$ (right-hand rule).",
          zh: "**奇點（孔洞）處理與三維通量定理**：若 $\\mathbf{F}$ 在 $C$ 內部有奇點（如原點 $(0,0)$），則**不可**對實心區域直接套用 Green 定理！必須在奇點周圍挖去一個小圓 $C_\\varepsilon$，在**環狀區域**上應用 Green 定理（外逆內順）。三維推廣：**散度定理（Gauss）** $\\iint_{\\partial V} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV$；**Stokes 定理** $\\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}\\,dS$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 185" style="width:100%;height:auto;max-width:560px;" role="img" aria-label="Green's theorem on an annulus excluding a singularity at the origin" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-m2011-ch7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
          </marker>
          <marker id="arr-m2011-ch7r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="185" rx="8" fill="#ffffff"/>
        <!-- Left: Annulus -->
        <ellipse cx="140" cy="92" rx="102" ry="60" fill="rgba(13,148,136,0.14)" stroke="#0d9488" stroke-width="2.2"/>
        <path d="M 242 92 A 102 60 0 0 0 140 32" fill="none" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr-m2011-ch7)"/>
        <circle cx="140" cy="92" r="24" fill="#ffffff" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
        <path d="M 116 92 A 24 24 0 0 1 140 68" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2011-ch7r)"/>
        <circle cx="140" cy="92" r="3.5" fill="#dc2626"/>
        <text x="128" y="108" fill="#dc2626" font-size="10" font-weight="700">(0,0)</text>
        <text x="48" y="30" fill="#0d9488" font-size="11" font-weight="700">Outer C (CCW)</text>
        <text x="170" y="88" fill="#dc2626" font-size="10.5" font-weight="700">Inner C_ε (CW)</text>
        <text x="42" y="172" fill="#334155" font-size="10.5">Region D always stays on your LEFT!</text>

        <!-- Right: Decision Tree -->
        <rect x="275" y="16" width="270" height="152" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="288" y="38" fill="#0f172a" font-size="11.5" font-weight="700">Work Integral ∫_C F · dr Strategy:</text>
        <text x="288" y="62" fill="#7c3aed" font-size="10.5" font-weight="700">1. Check Q_x − P_y (or curl F) &amp; domain</text>
        <text x="296" y="80" fill="#334155" font-size="10.2">If 0 on simply connected ⇒ Φ(B) − Φ(A)</text>
        <text x="288" y="103" fill="#0d9488" font-size="10.5" font-weight="700">2. Closed planar curve (no holes inside)?</text>
        <text x="296" y="121" fill="#334155" font-size="10.2">Apply Green's Thm: ±∬_D (Q_x − P_y) dA</text>
        <text x="288" y="144" fill="#dc2626" font-size="10.5" font-weight="700">3. Singularity inside &amp; Q_x = P_y?</text>
        <text x="296" y="161" fill="#334155" font-size="10.2">Deform C to unit circle C_ε (gives 2π!)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 7.1: Left — positive orientation on an annulus with a singularity at (0,0); Right — 3-step decision tree for work integrals.",
        zh: "圖 7.1：左 — 含原點奇點的環狀區域正向定向（外逆內順）；右 — 功線積分的三步解題決策樹。"
      },
      methodSteps: [
        {
          en: "First inspect the domain for singularities (denominators like $x^2+y^2=0$) and compute $Q_x - P_y$ (or $\\nabla\\times\\mathbf{F}$ in 3D).",
          zh: "先檢查向量場分母是否有奇點（如 $x^2+y^2=0$），再計算 $Q_x - P_y$（三維算旋度 $\\nabla\\times\\mathbf{F}$）。"
        },
        {
          en: "If conservative on a simply connected domain, recover $\\Phi$ step-by-step (NEVER drop the arbitrary function $h(y)$ or $h(y,z)$!) and compute $\\Phi(B) - \\Phi(A)$.",
          zh: "若在單連通區域保守，依序積分並保留 $h(y)$ 或 $h(y,z)$ 還原位能 $\\Phi$，再用端點公式 $\\Phi(B)-\\Phi(A)$。"
        },
        {
          en: "For a planar closed curve (or open curve after adding a closing segment $L$), check orientation: CCW is $+$, CW is $-$, then evaluate $\\iint_D (Q_x - P_y)\\,dA$.",
          zh: "遇到封閉平面曲線（或補線段 $L$ 封閉後的開放曲線），先確認方向（逆時針為正，順時針為負），再算二重積分 $\\iint_D (Q_x - P_y)\\,dA$。"
        },
        {
          en: "If $Q_x = P_y$ everywhere except at an enclosed singularity $(0,0)$, replace the complicated outer loop $C$ by a small CCW circle $C_\\varepsilon$ around $(0,0)$ and parametrize directly.",
          zh: "若除包圍的奇點 $(0,0)$ 外處處滿足 $Q_x = P_y$，利用環域 Green 定理將複雜外圈 $C$ 替換成小圓 $C_\\varepsilon$（同向逆時針）直接參數化積分。"
        }
      ],
      workedExample: {
        problem: {
          en: "Evaluate $\\oint_C \\frac{-y\\,dx + x\\,dy}{x^2 + y^2}$, where $C$ is the counterclockwise ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$.",
          zh: "計算環線積分 $\\oint_C \\frac{-y\\,dx + x\\,dy}{x^2 + y^2}$，其中 $C$ 為逆時針方向的橢圓 $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$。"
        },
        steps: [
          {
            en: "Let $P = \\frac{-y}{x^2+y^2}$ and $Q = \\frac{x}{x^2+y^2}$. Everywhere on $\\mathbb{R}^2\\setminus\\{(0,0)\\}$, $Q_x = \\frac{(x^2+y^2)-x(2x)}{(x^2+y^2)^2} = \\frac{y^2-x^2}{(x^2+y^2)^2}$ and $P_y = \\frac{-(x^2+y^2)-(-y)(2y)}{(x^2+y^2)^2} = \\frac{y^2-x^2}{(x^2+y^2)^2}$, so $Q_x - P_y = 0$.",
            zh: "令 $P = \\frac{-y}{x^2+y^2}$、$Q = \\frac{x}{x^2+y^2}$。在 $\\mathbb{R}^2\\setminus\\{(0,0)\\}$ 上，$Q_x = \\frac{y^2-x^2}{(x^2+y^2)^2} = P_y$，故 $Q_x - P_y = 0$。"
          },
          {
            en: "Because $(0,0)$ lies **inside** $C$, we cannot conclude the integral is $0$! Punch out the unit circle $C_1: x^2+y^2=1$ inside $C$, and let $D$ be the annulus between $C$ (CCW) and $C_1$ (CW).",
            zh: "由於奇點 $(0,0)$ 位於 $C$ **內部**，不可直接斷言積分為 $0$！在內部挖去單位圓 $C_1: x^2+y^2=1$，令 $D$ 為 $C$（逆時針）與 $C_1$（順時針）之間的環狀區域。"
          },
          {
            en: "Apply Green's Theorem on the singularity-free annulus $D$: $\\oint_{C\\text{ (CCW)}} \\mathbf{F}\\cdot d\\mathbf{r} + \\oint_{C_1\\text{ (CW)}} \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_D (Q_x - P_y)\\,dA = 0$, hence $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\oint_{C_1\\text{ (CCW)}} \\mathbf{F}\\cdot d\\mathbf{r}$.",
            zh: "在無奇點的環域 $D$ 上套用 Green 定理：$\\oint_{C\\text{ (CCW)}} \\mathbf{F}\\cdot d\\mathbf{r} + \\oint_{C_1\\text{ (CW)}} \\mathbf{F}\\cdot d\\mathbf{r} = 0$，因此 $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\oint_{C_1\\text{ (CCW)}} \\mathbf{F}\\cdot d\\mathbf{r}$。"
          },
          {
            en: "Parametrize $C_1$ (CCW): $x=\\cos t, y=\\sin t$ ($0\\le t\\le 2\\pi$), so $x^2+y^2=1, dx=-\\sin t\\,dt, dy=\\cos t\\,dt$. Thus $\\int_0^{2\\pi} (\\sin^2 t + \\cos^2 t)\\,dt = \\int_0^{2\\pi} 1\\,dt = 2\\pi$.",
            zh: "參數化單位圓 $C_1$（逆時針）：$x=\\cos t, y=\\sin t$（$0\\le t\\le 2\\pi$），得 $\\int_0^{2\\pi} (\\sin^2 t + \\cos^2 t)\\,dt = \\int_0^{2\\pi} 1\\,dt = 2\\pi$。"
          }
        ],
        answer: {
          en: "$2\\pi$",
          zh: "線積分值 $2\\pi$。"
        }
      },
      examTraps: [
        {
          en: "**Claiming $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}=0$ when $Q_x=P_y$ across a singularity**: $\\mathbb{R}^2\\setminus\\{(0,0)\\}$ is NOT simply connected! Always check whether $(0,0)$ is inside $C$.",
          zh: "**忽略奇點誤判積分為零**：$\\mathbb{R}^2\\setminus\\{(0,0)\\}$ 不是單連通區域！看到 $Q_x=P_y$ 時，必須確認封閉曲線內部沒有分母為零的奇點。"
        },
        {
          en: "**Forgetting to subtract the closing segment**: When closing an open arc $C$ with $L$, $\\int_C = \\oint_{C\\cup L} - \\int_L$ (pay strict attention to the direction of $L$!).",
          zh: "**忘記減回補線段 $L$**：將開放曲線 $C$ 補上 $L$ 封閉後，必須算出 $\\int_L$ 並執行 $\\int_C = \\oint_{C\\cup L} - \\int_L$，且要注意 $L$ 的起終點方向。"
        },
        {
          en: "**Wrong sign for CW orientation**: Green's Theorem assumes counterclockwise orientation for the outer boundary; clockwise orientation negates the double integral.",
          zh: "**順時針方向忘記加負號**：Green 定理預設外邊界為逆時針方向；若題目指定順時針，結果必須加上負號。"
        }
      ]
    }
  ],

  // ==========================================================================
  // Practice Paper — Aligned with HKUST MATH 2011 Final Examination
  // 120 minutes | 100 marks | No Calculator | Q1–Q4 × 10m + Q5–Q8 × 15m | 0 MCQs
  // ==========================================================================
  practicePaper: {
    title: "MATH 2011 — Mock Final Examination (HKUST Format)",
    durationMinutes: 120,
    totalMarks: 100,
    instructions:
      "Answer ALL 8 written questions (Q1–Q4: 10 marks each; Q5–Q8: 15 marks each; Total: 100 marks). NO CALCULATOR, NO NOTES, and NO FORMULA SHEET are permitted. Show all intermediate steps, coordinate traces, region sketches, and boundary checks clearly. Leave all final answers in exact symbolic form (e.g., $\\pi, e, \\sqrt{\\cdot}$, reduced fractions).",
    deductionRules: [
      {
        en: "**No Calculator & Exact Symbolic Form**: Calculators are strictly prohibited. All answers must be left in exact form ($\\pi, e, \\sqrt{\\cdot}$, reduced fractions) rather than decimal approximations.",
        zh: "**禁用計算機與精確符號作答**：嚴禁使用計算機。所有最終答案須保留精確符號形式（如 $\\pi, e, \\sqrt{\\cdot}$ 及最簡分數），不可取近似小數。"
      },
      {
        en: "**Mandatory Sketches & Justifications**: For Q1, Q5, and Q6, you must draw clearly labeled coordinate traces / 2D integration regions with boundary equations and intersection points. Partial credit requires explicit intermediate steps and domain/boundary checks.",
        zh: "**必須繪製草圖與寫明推導步驟**：第 1、5、6 題須繪製清楚標註邊界方程式與交點的截線或積分區域草圖；所有題目須寫出完整推導與邊界檢驗方可獲滿分。"
      }
    ],
    questions: [
      // ----------------------------------------------------------------------
      // Q1 (10 marks, graph): Quadric Surface Completing the Square & Traces
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q1",
        number: 1,
        title: "Quadric Surface Identification, Completing the Square & Traces",
        marks: 10,
        topic: "Quadric Surfaces",
        type: "graph",
        stem: "Consider the quadric surface $S$ defined by $$9x^2 - 4y^2 + 36z^2 - 18x - 16y - 43 = 0.$$",
        diagramSvg: `<svg viewBox="0 0 540 190" style="width:100%;height:auto;max-width:540px;" role="img" aria-label="Blank coordinate axes for sketching quadric surface traces" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-m2011-q1p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
            </marker>
          </defs>
          <rect x="0" y="0" width="540" height="190" rx="8" fill="#ffffff"/>
          <!-- Left grid: trace in y = -2 (x vs z) -->
          <rect x="25" y="18" width="220" height="150" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="35" y1="95" x2="235" y2="95" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q1p)"/>
          <line x1="115" y1="160" x2="115" y2="25" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q1p)"/>
          <text x="228" y="88" fill="#0f172a" font-size="11" font-weight="700">x</text>
          <text x="122" y="34" fill="#0f172a" font-size="11" font-weight="700">z</text>
          <text x="35" y="182" fill="#334155" font-size="10.5" font-weight="700">Trace 1: Plane y = −2 (x-z plane)</text>

          <!-- Right grid: trace in z = 0 (x vs y) -->
          <rect x="290" y="18" width="220" height="150" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="300" y1="80" x2="500" y2="80" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q1p)"/>
          <line x1="380" y1="160" x2="380" y2="25" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q1p)"/>
          <text x="493" y="73" fill="#0f172a" font-size="11" font-weight="700">x</text>
          <text x="387" y="34" fill="#0f172a" font-size="11" font-weight="700">y</text>
          <text x="302" y="182" fill="#334155" font-size="10.5" font-weight="700">Trace 2: Plane z = 0 (x-y plane)</text>
        </svg>`,
        diagramCaption: {
          en: "Coordinate planes provided for sketching the traces of S in part (b).",
          zh: "供第 (b) 小題繪製曲面 S 截線草圖的坐標平面。"
        },
        sketchPrompt: "Sketch both traces on the pad: (1) the y = -2 trace in the xz-plane and (2) the z = 0 trace in the xy-plane with center, vertices, and asymptotes labeled.",
        parts: [
          {
            label: "(a)",
            marks: 4,
            text: "Complete the square to express $S$ in standard form, identify the type of quadric surface, and state its center and axis of symmetry."
          },
          {
            label: "(b)",
            marks: 3,
            text: "Find the equations of the traces of $S$ in the planes $y = -2$ and $z = 0$, and **sketch** both traces clearly with center and vertices labeled."
          },
          {
            label: "(c)",
            marks: 3,
            text: "Classify each of the following three surfaces (state the exact surface name): (i) $z = \\frac{x^2}{4} - \\frac{y^2}{9}$, (ii) $-\\frac{x^2}{4} - \\frac{y^2}{9} + z^2 = 1$, and (iii) $\\frac{x^2}{4} + \\frac{y^2}{9} - z^2 = 0$."
          }
        ],
        solution: {
          steps: [
            "**(a) Completing the square [+2]:** Group variables: $9(x^2 - 2x) - 4(y^2 + 4y) + 36z^2 = 43$. Complete each square: $9[(x-1)^2 - 1] - 4[(y+2)^2 - 4] + 36z^2 = 43 \\implies 9(x-1)^2 - 9 - 4(y+2)^2 + 16 + 36z^2 = 43 \\implies 9(x-1)^2 - 4(y+2)^2 + 36z^2 = 36$.",
            "**(a) Standard form & identification [+2]:** Divide by $36$: $$\\frac{(x-1)^2}{4} - \\frac{(y+2)^2}{9} + z^2 = 1.$$ Since there is **one** minus sign and RHS $= 1$, $S$ is a **hyperboloid of one sheet** centered at $(1, -2, 0)$ with symmetry axis parallel to the **$y$-axis** (the line $x=1, z=0$).",
            "**(b) Traces [+3]:** • Set $y = -2$: $\\frac{(x-1)^2}{4} + z^2 = 1$, an **ellipse** centered at $(1, -2, 0)$ with semi-axes $2$ (along $x$) and $1$ (along $z$), vertices $(3,-2,0), (-1,-2,0), (1,-2,1), (1,-2,-1)$ **[+1.5]**. • Set $z = 0$: $\\frac{(x-1)^2}{4} - \\frac{(y+2)^2}{9} = 1$, a **hyperbola** opening parallel to the $x$-axis, centered at $(1,-2,0)$ with vertices $(3,-2,0)$ and $(-1,-2,0)$ and asymptotes $y+2 = \\pm\\frac{3}{2}(x-1)$ **[+1.5]**.",
            "**(c) Surface classification [+3]:** (i) **Hyperbolic paraboloid** (saddle) **[+1]**; (ii) **Hyperboloid of two sheets** (two minuses, RHS $=1$) **[+1]**; (iii) **Elliptic cone** (two pluses, one minus, RHS $=0$) **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 540 190" style="width:100%;height:auto;max-width:540px;" role="img" aria-label="Solution traces: ellipse in y=-2 and hyperbola in z=0" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arr-m2011-q1s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="540" height="190" rx="8" fill="#ffffff"/>
            <!-- Left: Ellipse (x-1)^2/4 + z^2 = 1 -->
            <rect x="20" y="16" width="230" height="152" fill="#f8fafc" stroke="#cbd5e1"/>
            <line x1="32" y1="96" x2="238" y2="96" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q1s)"/>
            <line x1="105" y1="160" x2="105" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q1s)"/>
            <ellipse cx="135" cy="96" rx="56" ry="28" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="2.2"/>
            <circle cx="135" cy="96" r="3.5" fill="#dc2626"/>
            <text x="139" y="90" fill="#dc2626" font-size="10" font-weight="700">(1,0)</text>
            <text x="193" y="110" fill="#5b21b6" font-size="9.5" font-weight="700">(3,0)</text>
            <text x="58" y="110" fill="#5b21b6" font-size="9.5" font-weight="700">(-1,0)</text>
            <text x="122" y="62" fill="#5b21b6" font-size="9.5" font-weight="700">(1,1)</text>
            <text x="34" y="182" fill="#0f172a" font-size="10.5" font-weight="700">y = −2: Ellipse (x−1)²/4 + z² = 1</text>

            <!-- Right: Hyperbola (x-1)^2/4 - (y+2)^2/9 = 1 -->
            <rect x="285" y="16" width="235" height="152" fill="#f8fafc" stroke="#cbd5e1"/>
            <line x1="295" y1="74" x2="508" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q1s)"/>
            <line x1="380" y1="162" x2="380" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q1s)"/>
            <line x1="320" y1="160" x2="480" y2="52" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="320" y1="52" x2="480" y2="160" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
            <path d="M 476 58 Q 422 106 476 154" fill="none" stroke="#2563eb" stroke-width="2.2"/>
            <path d="M 324 58 Q 378 106 324 154" fill="none" stroke="#2563eb" stroke-width="2.2"/>
            <circle cx="400" cy="106" r="3" fill="#dc2626"/>
            <circle cx="449" cy="106" r="3.5" fill="#2563eb"/>
            <circle cx="351" cy="106" r="3.5" fill="#2563eb"/>
            <text x="394" y="98" fill="#dc2626" font-size="9.5" font-weight="700">(1,−2)</text>
            <text x="453" y="114" fill="#1d4ed8" font-size="9.5" font-weight="700">(3,−2)</text>
            <text x="312" y="114" fill="#1d4ed8" font-size="9.5" font-weight="700">(−1,−2)</text>
            <text x="296" y="182" fill="#0f172a" font-size="10.5" font-weight="700">z = 0: Hyperbola opening along x</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 1: Traces of S in the planes y = −2 (ellipse) and z = 0 (hyperbola).",
            zh: "解答圖 1：曲面 S 在 y = −2 平面的橢圓截線與 z = 0 平面的雙曲線截線。"
          },
          finalAnswer:
            "(a) $\\frac{(x-1)^2}{4}-\\frac{(y+2)^2}{9}+z^2=1$, hyperboloid of one sheet centered at $(1,-2,0)$, axis parallel to $y$-axis; (b) $y=-2$ ellipse, $z=0$ hyperbola; (c) (i) hyperbolic paraboloid, (ii) hyperboloid of two sheets, (iii) elliptic cone."
        }
      },

      // ----------------------------------------------------------------------
      // Q2 (10 marks, written): Implicit Differentiation, Gradient & Intersection Tangent Line
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q2",
        number: 2,
        title: "Implicit Differentiation, Gradient Vector & Intersection Curve Tangent",
        marks: 10,
        topic: "Gradients & Intersection Curves",
        type: "written",
        stem: "Consider the planar curve $C$ defined implicitly by $F(x, y) = x^2 + 3xy + 2y^2 - 12 = 0$, and the point $P(2, 1)$ lying on $C$.",
        parts: [
          {
            label: "(a)",
            marks: 3,
            text: "Find the slope $\\frac{dy}{dx}$ of the tangent line $L$ to $C$ at $P(2, 1)$ using **implicit differentiation**."
          },
          {
            label: "(b)",
            marks: 3,
            text: "Compute the gradient $\\nabla F(2, 1)$, explain how it gives the slope $\\frac{dy}{dx}$ of $L$, and write the equation of $L$ in the form $y = mx + b$."
          },
          {
            label: "(c)",
            marks: 4,
            text: "Now let $\\Gamma$ be the 3D space curve formed by the intersection of the cylinder $x^2 + 3xy + 2y^2 = 12$ and the plane $2x - y + 3z = 9$. Find a vector equation for the tangent line to $\\Gamma$ at the point $Q(2, 1, 2)$."
          }
        ],
        solution: {
          steps: [
            "**(a) Implicit differentiation [+3]:** Differentiate $x^2 + 3xy + 2y^2 - 12 = 0$ with respect to $x$: $$2x + 3y + 3x\\frac{dy}{dx} + 4y\\frac{dy}{dx} = 0 \\quad [+1.5].$$ Substitute $(x, y) = (2, 1)$: $4 + 3 + (6 + 4)\\frac{dy}{dx} = 0 \\implies 10\\frac{dy}{dx} = -7 \\implies \\frac{dy}{dx} = -\\frac{7}{10}$ **[+1.5]**.",
            "**(b) Gradient & tangent line [+3]:** $\\nabla F(x, y) = \\langle F_x, F_y \\rangle = \\langle 2x + 3y, \\; 3x + 4y \\rangle$, so $\\nabla F(2, 1) = \\langle 7, 10 \\rangle$ **[+1]**. Since $\\nabla F(2, 1)$ is normal to the level curve $F=0$ at $P$, any tangent vector $\\langle 1, dy/dx \\rangle$ satisfies $\\nabla F\\cdot\\langle 1, dy/dx\\rangle = 0$, giving $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{7}{10}$ **[+1]**. Equation of $L$: $y - 1 = -\\frac{7}{10}(x - 2) \\implies y = -\\frac{7}{10}x + \\frac{12}{5}$ **[+1]**.",
            "**(c) 3D intersection tangent line [+4]:** Verify $Q(2, 1, 2)$ lies on both surfaces ($4+6+2=12$ and $4-1+6=9$). Let $G_1(x,y,z) = x^2+3xy+2y^2$ and $G_2(x,y,z) = 2x-y+3z$. Normal vectors at $Q$ are $\\mathbf{n}_1 = \\nabla G_1(2,1,2) = \\langle 7, 10, 0 \\rangle$ and $\\mathbf{n}_2 = \\nabla G_2(2,1,2) = \\langle 2, -1, 3 \\rangle$ **[+1.5]**.",
            "The tangent direction to $\\Gamma$ is orthogonal to both normals: $$\\mathbf{v} = \\mathbf{n}_1 \\times \\mathbf{n}_2 = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 7 & 10 & 0 \\\\ 2 & -1 & 3 \\end{vmatrix} = \\langle 30, -21, -27 \\rangle = 3\\langle 10, -7, -9 \\rangle \\quad [+1.5].$$ Thus the tangent line is $\\mathbf{r}(t) = \\langle 2, 1, 2 \\rangle + t\\langle 10, -7, -9 \\rangle$, $t\\in\\mathbb{R}$ **[+1]**."
          ],
          finalAnswer:
            "(a) $\\frac{dy}{dx} = -\\frac{7}{10}$; (b) $\\nabla F(2,1) = \\langle 7, 10\\rangle$, $L: y = -\\frac{7}{10}x + \\frac{12}{5}$; (c) $\\mathbf{r}(t) = \\langle 2, 1, 2 \\rangle + t\\langle 10, -7, -9 \\rangle$."
        }
      },

      // ----------------------------------------------------------------------
      // Q3 (10 marks, written): Tangent Plane, Normal Line & Linear Approximation
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q3",
        number: 3,
        title: "Tangent Plane, Normal Line & Linear Approximation",
        marks: 10,
        topic: "Tangent Planes & Differentials",
        type: "written",
        stem: "Consider the two-variable function $z = f(x, y) = \\sqrt{x^2 + 4y^2}$ and the point $P(3, 2, 5)$ on its graph.",
        parts: [
          {
            label: "(a)",
            marks: 5,
            text: "Find the equation of the **tangent plane** and a vector (or symmetric) equation of the **normal line** to the surface $z = \\sqrt{x^2 + 4y^2}$ at $P(3, 2, 5)$."
          },
          {
            label: "(b)",
            marks: 5,
            text: "Using linear approximation at $(3, 2)$, estimate the change $\\Delta z$ and the value of $f(3.1, 1.9)$ when $x$ increases from $3$ to $3.1$ and $y$ decreases from $2$ to $1.9$. Express your answers as exact reduced fractions."
          }
        ],
        solution: {
          steps: [
            "**(a) Partial derivatives [+2]:** $f_x(x, y) = \\frac{x}{\\sqrt{x^2 + 4y^2}}$ and $f_y(x, y) = \\frac{4y}{\\sqrt{x^2 + 4y^2}}$. At $(3, 2)$, $\\sqrt{3^2 + 4(2^2)} = \\sqrt{25} = 5$, so $f_x(3, 2) = \\frac{3}{5}$ and $f_y(3, 2) = \\frac{8}{5}$ **[+2]**.",
            "**(a) Tangent plane & normal line [+3]:** Tangent plane: $z - 5 = \\frac{3}{5}(x - 3) + \\frac{8}{5}(y - 2) \\iff 3x + 8y - 5z = 0$ **[+1.5]**. A normal vector to $F(x,y,z) = 3x + 8y - 5z$ (or $\\langle f_x, f_y, -1\\rangle$) is $\\mathbf{n} = \\langle 3, 8, -5 \\rangle$, so the normal line is $\\mathbf{r}(t) = \\langle 3, 2, 5 \\rangle + t\\langle 3, 8, -5 \\rangle$ (or $\\frac{x-3}{3} = \\frac{y-2}{8} = \\frac{z-5}{-5}$) **[+1.5]**.",
            "**(b) Linear approximation [+5]:** Here $\\Delta x = 3.1 - 3 = \\frac{1}{10}$ and $\\Delta y = 1.9 - 2 = -\\frac{1}{10}$ **[+1]**. Using $\\Delta z \\approx df = f_x(3,2)\\Delta x + f_y(3,2)\\Delta y$: $$\\Delta z \\approx \\frac{3}{5}\\left(\\frac{1}{10}\\right) + \\frac{8}{5}\\left(-\\frac{1}{10}\\right) = \\frac{3 - 8}{50} = -\\frac{5}{50} = -\\frac{1}{10} \\quad [+2.5].$$",
            "Therefore, $f(3.1, 1.9) \\approx f(3,2) + \\Delta z \\approx 5 - \\frac{1}{10} = \\frac{49}{10}$ **[+1.5]**."
          ],
          finalAnswer:
            "(a) Tangent plane: $3x + 8y - 5z = 0$; Normal line: $\\mathbf{r}(t) = \\langle 3, 2, 5 \\rangle + t\\langle 3, 8, -5 \\rangle$; (b) $\\Delta z \\approx -\\frac{1}{10}$, $f(3.1, 1.9) \\approx \\frac{49}{10}$."
        }
      },

      // ----------------------------------------------------------------------
      // Q4 (10 marks, written): Second Derivative Test & Absolute Extrema on Closed Disk
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q4",
        number: 4,
        title: "Critical Points Classification & Absolute Extrema on a Closed Disk",
        marks: 10,
        topic: "Local & Absolute Extrema",
        type: "written",
        stem: "Answer both optimization parts without using a calculator.",
        parts: [
          {
            label: "(a)",
            marks: 4,
            text: "Find all critical points of $g(x, y) = x^3 - 3xy + y^3$ on $\\mathbb{R}^2$ and classify each as a local maximum, local minimum, or saddle point using the Second Derivative Test."
          },
          {
            label: "(b)",
            marks: 6,
            text: "Find the **absolute maximum** and **absolute minimum** values of $f(x, y) = x^2 + y^2 - 4x + 2$ on the closed disk $R = \\{(x, y) : x^2 + y^2 \\le 9\\}$, and state all points where each extremum is attained."
          }
        ],
        solution: {
          steps: [
            "**(a) Critical points of $g$ [+2]:** $g_x = 3x^2 - 3y = 0 \\implies y = x^2$; $g_y = -3x + 3y^2 = 0 \\implies x = y^2$. Substituting gives $x = x^4 \\implies x(x^3 - 1) = 0 \\implies x = 0$ or $x = 1$. Hence the critical points are $(0, 0)$ and $(1, 1)$ **[+2]**.",
            "**(a) Second Derivative Test [+2]:** $g_{xx} = 6x$, $g_{yy} = 6y$, $g_{xy} = -3$, so $D(x,y) = 36xy - 9$. • At $(0,0)$: $D(0,0) = -9 < 0 \\implies$ **saddle point** **[+1]**. • At $(1,1)$: $D(1,1) = 27 > 0$ and $g_{xx}(1,1) = 6 > 0 \\implies$ **local minimum** **[+1]**.",
            "**(b) Interior of $R$ ($x^2+y^2 < 9$) [+2]:** $f_x = 2x - 4 = 0 \\implies x = 2$; $f_y = 2y = 0 \\implies y = 0$. Since $2^2 + 0^2 = 4 < 9$, $(2, 0)$ is strictly inside $R$, with $f(2, 0) = 4 + 0 - 8 + 2 = -2$ **[+2]**.",
            "**(b) Boundary of $R$ ($x^2+y^2 = 9$) [+3]:** On the circle $x^2 + y^2 = 9$ (with $-3 \\le x \\le 3$), $f(x,y) = 9 - 4x + 2 = 11 - 4x$ (alternatively by Lagrange: $\\langle 2x-4, 2y \\rangle = \\lambda\\langle 2x, 2y \\rangle$ gives $y=0$ so $x=\\pm 3$). Since $11 - 4x$ is linear in $x \\in [-3, 3]$, boundary extrema occur at the endpoints $(-3, 0)$ and $(3, 0)$: $f(-3, 0) = 23$ and $f(3, 0) = -1$ **[+3]**.",
            "**(b) Comparison [+1]:** Comparing $f(2,0)=-2$, $f(3,0)=-1$, and $f(-3,0)=23$: Absolute maximum is $23$ at $(-3, 0)$; absolute minimum is $-2$ at $(2, 0)$ **[+1]**."
          ],
          finalAnswer:
            "(a) $(0,0)$ is a saddle point, $(1,1)$ is a local minimum; (b) Absolute max $= 23$ at $(-3, 0)$, absolute min $= -2$ at $(2, 0)$."
        }
      },

      // ----------------------------------------------------------------------
      // Q5 (15 marks, graph): Double Integral Region Sketch & Order Reversal
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q5",
        number: 5,
        title: "Double Integral Region Sketching & Order Reversal",
        marks: 15,
        topic: "Double Integrals — Order Reversal",
        type: "graph",
        stem: "Consider the iterated integral $$I = \\int_0^1 \\int_{\\sqrt{y}}^1 \\cos(x^3)\\,dx\\,dy.$$",
        diagramSvg: `<svg viewBox="0 0 340 210" style="width:100%;height:auto;max-width:340px;" role="img" aria-label="Blank xy-axes from 0 to 1 for sketching region D" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-m2011-q5p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
            </marker>
          </defs>
          <rect x="0" y="0" width="340" height="210" rx="8" fill="#ffffff"/>
          <rect x="45" y="25" width="230" height="145" fill="#f8fafc" stroke="#cbd5e1"/>
          <line x1="35" y1="160" x2="295" y2="160" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-m2011-q5p)"/>
          <line x1="65" y1="180" x2="65" y2="18" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-m2011-q5p)"/>
          <line x1="235" y1="155" x2="235" y2="165" stroke="#475569" stroke-width="1.5"/>
          <line x1="60" y1="45" x2="70" y2="45" stroke="#475569" stroke-width="1.5"/>
          <text x="231" y="178" fill="#0f172a" font-size="11" font-weight="700">1</text>
          <text x="50" y="49" fill="#0f172a" font-size="11" font-weight="700">1</text>
          <text x="50" y="175" fill="#0f172a" font-size="11">0</text>
          <text x="298" y="164" fill="#0f172a" font-size="11.5" font-weight="700">x</text>
          <text x="72" y="24" fill="#0f172a" font-size="11.5" font-weight="700">y</text>
        </svg>`,
        diagramCaption: {
          en: "Coordinate grid for sketching the region of integration D.",
          zh: "用於繪製積分區域 D 草圖的坐標網格。"
        },
        sketchPrompt: "Sketch the region D = {(x,y) : 0 ≤ y ≤ 1, √y ≤ x ≤ 1} on the pad, label boundary curves y = x², y = 0, x = 1, and draw a vertical slice arrow.",
        parts: [
          {
            label: "(a)",
            marks: 5,
            text: "Sketch the region of integration $D$ in the $xy$-plane, clearly labeling all boundary curves and corner intersections, and state why the order of integration should be reversed."
          },
          {
            label: "(b)",
            marks: 10,
            text: "Reverse the order of integration to $dy\\,dx$ and evaluate $I$ in exact form."
          }
        ],
        solution: {
          steps: [
            "**(a) Region sketch & bounds [+5]:** From $0 \\le y \\le 1$ and $\\sqrt{y} \\le x \\le 1$, squaring with $x\\ge 0$ gives $y \\le x^2$. Thus $D$ is bounded below by $y = 0$, on the right by $x = 1$, and above by the parabola $y = x^2$, with vertices $(0,0)$, $(1,0)$, and $(1,1)$ **[+4]**. Because $\\int \\cos(x^3)\\,dx$ has no elementary antiderivative, we reverse to $dy\\,dx$ **[+1]**.",
            "**(b) New limits [+4]:** Slicing vertically across $D$: $x$ ranges from $0$ to $1$, and for each fixed $x$, $y$ runs from $y = 0$ up to $y = x^2$: $$I = \\int_0^1 \\int_0^{x^2} \\cos(x^3)\\,dy\\,dx \\quad [+4].$$",
            "**(b) Evaluation [+6]:** Integrate with respect to $y$: $$I = \\int_0^1 \\left[y\\cos(x^3)\\right]_{y=0}^{y=x^2} dx = \\int_0^1 x^2 \\cos(x^3)\\,dx \\quad [+3].$$ Let $u = x^3$, so $du = 3x^2\\,dx$ ($u=0$ to $u=1$): $$I = \\frac{1}{3}\\int_0^1 \\cos(u)\\,du = \\left[\\frac{1}{3}\\sin(x^3)\\right]_0^1 = \\frac{\\sin(1)}{3} \\quad [+3].$$"
          ],
          diagramSvg: `<svg viewBox="0 0 360 210" style="width:100%;height:auto;max-width:360px;" role="img" aria-label="Solution shaded region D under y=x^2 from x=0 to 1" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arr-m2011-q5s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="360" height="210" rx="8" fill="#ffffff"/>
            <line x1="35" y1="165" x2="305" y2="165" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-m2011-q5s)"/>
            <line x1="65" y1="185" x2="65" y2="18" stroke="#475569" stroke-width="1.6" marker-end="url(#arr-m2011-q5s)"/>
            <!-- Region under y=x^2 from (65,165) to (245,45) -->
            <path d="M 65 165 Q 155 165 245 45 L 245 165 Z" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="2.2"/>
            <!-- Vertical slice -->
            <line x1="175" y1="165" x2="175" y2="120" stroke="#2563eb" stroke-width="2.4"/>
            <text x="180" y="148" fill="#2563eb" font-size="10.5" font-weight="700">0 ≤ y ≤ x²</text>
            <circle cx="245" cy="45" r="3.5" fill="#dc2626"/>
            <text x="252" y="48" fill="#dc2626" font-size="10.5" font-weight="700">(1, 1)</text>
            <circle cx="245" cy="165" r="3.5" fill="#dc2626"/>
            <text x="240" y="182" fill="#dc2626" font-size="10.5" font-weight="700">(1, 0)</text>
            <text x="128" y="96" fill="#5b21b6" font-size="11" font-weight="700">y = x²</text>
            <text x="252" y="110" fill="#5b21b6" font-size="10.5" font-weight="700">x = 1</text>
            <text x="308" y="169" fill="#0f172a" font-size="11">x</text>
            <text x="72" y="24" fill="#0f172a" font-size="11">y</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 5: Shaded region D = {(x,y) : 0 ≤ x ≤ 1, 0 ≤ y ≤ x²} with vertical slice shown.",
            zh: "解答圖 5：陰影積分區域 D = {(x,y) : 0 ≤ x ≤ 1, 0 ≤ y ≤ x²} 與垂直切片示意。"
          },
          finalAnswer: "(a) $D = \\{(x,y) : 0\\le x\\le 1,\\; 0\\le y\\le x^2\\}$; (b) $I = \\frac{\\sin(1)}{3}$."
        }
      },

      // ----------------------------------------------------------------------
      // Q6 (15 marks, graph): Polar Double Integral Region Sketch & Volume
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q6",
        number: 6,
        title: "Polar Double Integral — Base Region Sketch & Volume Evaluation",
        marks: 15,
        topic: "Polar Double Integrals",
        type: "graph",
        stem: "The surface of an island above sea level ($z = 0$) is modeled by $$z = e^{-(x^2 + y^2)/4} - e^{-1}$$ over the region $D = \\{(x, y) : z \\ge 0\\}$.",
        diagramSvg: `<svg viewBox="0 0 320 200" style="width:100%;height:auto;max-width:320px;" role="img" aria-label="Blank xy-plane for sketching polar base region D" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-m2011-q6p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
            </marker>
          </defs>
          <rect x="0" y="0" width="320" height="200" rx="8" fill="#ffffff"/>
          <line x1="35" y1="100" x2="285" y2="100" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q6p)"/>
          <line x1="160" y1="185" x2="160" y2="15" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-m2011-q6p)"/>
          <circle cx="160" cy="100" r="3" fill="#0f172a"/>
          <text x="278" y="92" fill="#0f172a" font-size="11" font-weight="700">x</text>
          <text x="167" y="24" fill="#0f172a" font-size="11" font-weight="700">y</text>
          <text x="40" y="192" fill="#334155" font-size="10.5">Sketch the base region D where z ≥ 0</text>
        </svg>`,
        diagramCaption: {
          en: "Coordinate plane for sketching the polar base region D.",
          zh: "用於繪製極坐標底面區域 D 的直角坐標平面。"
        },
        sketchPrompt: "Sketch the base disk D = {(x,y) : x² + y² ≤ 4} with radius and axis intercepts labeled, and show a typical polar ray r ∈ [0, 2].",
        parts: [
          {
            label: "(a)",
            marks: 5,
            text: "Determine the exact inequality describing the base region $D$ in Cartesian and polar coordinates, and **sketch** $D$ clearly with intercepts labeled."
          },
          {
            label: "(b)",
            marks: 10,
            text: "Set up and evaluate a double integral in polar coordinates to find the exact volume of the island above $z = 0$."
          }
        ],
        solution: {
          steps: [
            "**(a) Base region D [+5]:** Require $z \\ge 0$: $$e^{-(x^2+y^2)/4} \\ge e^{-1} \\iff -\\frac{x^2+y^2}{4} \\ge -1 \\iff x^2 + y^2 \\le 4 \\quad [+2.5].$$ In polar coordinates ($r^2 = x^2+y^2$): $0 \\le r \\le 2$ and $0 \\le \\theta \\le 2\\pi$, a closed disk of radius $2$ centered at $(0,0)$ with intercepts $(\\pm 2, 0)$ and $(0, \\pm 2)$ **[+2.5]**.",
            "**(b) Polar integral setup [+3]:** Using $dA = r\\,dr\\,d\\theta$: $$V = \\iint_D \\left(e^{-(x^2+y^2)/4} - e^{-1}\\right) dA = \\int_0^{2\\pi} \\int_0^2 \\left(e^{-r^2/4} - e^{-1}\\right) r\\,dr\\,d\\theta \\quad [+3].$$",
            "**(b) Inner radial integral [+5]:** Split into two terms: • For $\\int_0^2 r e^{-r^2/4}\\,dr$, let $u = \\frac{r^2}{4}$ ($du = \\frac{r}{2}\\,dr \\implies r\\,dr = 2\\,du$, $u$ from $0$ to $1$): $\\int_0^1 2e^{-u}\\,du = 2(1 - e^{-1})$ **[+3]**. • For $\\int_0^2 r e^{-1}\\,dr = e^{-1}\\left[\\frac{r^2}{2}\\right]_0^2 = 2e^{-1}$ **[+2]**.",
            "**(b) Combine & angular integral [+2]:** Inner value $= 2(1 - e^{-1}) - 2e^{-1} = 2 - 4e^{-1}$. Integrate over $\\theta \\in [0, 2\\pi]$: $$V = 2\\pi(2 - 4e^{-1}) = 4\\pi\\left(1 - \\frac{2}{e}\\right) \\quad [+2].$$"
          ],
          diagramSvg: `<svg viewBox="0 0 320 200" style="width:100%;height:auto;max-width:320px;" role="img" aria-label="Solution polar disk x^2+y^2≤4" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arr-m2011-q6s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="320" height="200" rx="8" fill="#ffffff"/>
            <circle cx="160" cy="100" r="65" fill="rgba(13,148,136,0.16)" stroke="#0d9488" stroke-width="2.2"/>
            <line x1="35" y1="100" x2="285" y2="100" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q6s)"/>
            <line x1="160" y1="185" x2="160" y2="15" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q6s)"/>
            <line x1="160" y1="100" x2="206" y2="54" stroke="#dc2626" stroke-width="2"/>
            <text x="176" y="72" fill="#dc2626" font-size="10.5" font-weight="700">r = 2</text>
            <text x="228" y="94" fill="#0f766e" font-size="10" font-weight="700">(2,0)</text>
            <text x="72" y="94" fill="#0f766e" font-size="10" font-weight="700">(−2,0)</text>
            <text x="165" y="32" fill="#0f766e" font-size="10" font-weight="700">(0,2)</text>
            <text x="165" y="176" fill="#0f766e" font-size="10" font-weight="700">(0,−2)</text>
            <text x="42" y="194" fill="#0f172a" font-size="10.5" font-weight="700">D: 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 6: Polar disk D = {(r,θ) : 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π}.",
            zh: "解答圖 6：極坐標底面圓盤 D = {(r,θ) : 0 ≤ r ≤ 2, 0 ≤ θ ≤ 2π}。"
          },
          finalAnswer: "(a) $x^2+y^2\\le 4$ ($0\\le r\\le 2,\\; 0\\le\\theta\\le 2\\pi$); (b) $V = 4\\pi\\left(1 - \\frac{2}{e}\\right)$."
        }
      },

      // ----------------------------------------------------------------------
      // Q7 (15 marks, written): 3D Solid Volume & Moment via Spherical Triple Integral
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q7",
        number: 7,
        title: "Triple Integral in Spherical Coordinates (Cone & Sphere Solid)",
        marks: 15,
        topic: "Triple Integrals — Spherical",
        type: "written",
        stem: "Let $E$ be the 3D solid region lying **inside** the sphere $x^2 + y^2 + z^2 = 9$ and **above** the cone $z = \\sqrt{3(x^2 + y^2)}$.",
        parts: [
          {
            label: "(a)",
            marks: 5,
            text: "Express both the volume $V = \\iiint_E 1\\,dV$ and the first moment $M_{xy} = \\iiint_E z\\,dV$ as iterated triple integrals in **spherical coordinates** $(\\rho, \\phi, \\theta)$, justifying every limit of integration."
          },
          {
            label: "(b)",
            marks: 10,
            text: "Evaluate both triple integrals in exact form (and hence find the centroid height $\\bar{z} = M_{xy}/V$)."
          }
        ],
        solution: {
          steps: [
            "**(a) Spherical bounds [+3]:** Inside sphere $x^2+y^2+z^2 \\le 9 \\implies 0 \\le \\rho \\le 3$ **[+1]**. Cone boundary: $z = \\sqrt{3(x^2+y^2)} \\implies \\rho\\cos\\phi = \\sqrt{3}\\rho\\sin\\phi \\implies \\tan\\phi = \\frac{1}{\\sqrt{3}} \\implies \\phi = \\frac{\\pi}{6}$; above the cone means $0 \\le \\phi \\le \\frac{\\pi}{6}$ **[+1]**. Full rotation around $z$-axis gives $0 \\le \\theta \\le 2\\pi$ **[+1]**.",
            "**(a) Iterated integrals [+2]:** With $dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$ and $z = \\rho\\cos\\phi$: $$V = \\int_0^{2\\pi} \\int_0^{\\pi/6} \\int_0^3 \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta, \\qquad M_{xy} = \\int_0^{2\\pi} \\int_0^{\\pi/6} \\int_0^3 \\rho^3\\sin\\phi\\cos\\phi\\,d\\rho\\,d\\phi\\,d\\theta \\quad [+2].$$",
            "**(b) Volume V [+5]:** Factor separable limits: $$V = \\left(\\int_0^{2\\pi} d\\theta\\right)\\left(\\int_0^{\\pi/6} \\sin\\phi\\,d\\phi\\right)\\left(\\int_0^3 \\rho^2\\,d\\rho\\right) = (2\\pi)\\left[-\\cos\\phi\\right]_0^{\\pi/6}\\left[\\frac{\\rho^3}{3}\\right]_0^3 = 2\\pi\\left(1 - \\frac{\\sqrt{3}}{2}\\right)(9) = 9\\pi(2 - \\sqrt{3}) \\quad [+5].$$",
            "**(b) Moment M_xy & centroid [+5]:** $$M_{xy} = \\left(\\int_0^{2\\pi} d\\theta\\right)\\left(\\int_0^{\\pi/6} \\sin\\phi\\cos\\phi\\,d\\phi\\right)\\left(\\int_0^3 \\rho^3\\,d\\rho\\right) = (2\\pi)\\left[\\frac{\\sin^2\\phi}{2}\\right]_0^{\\pi/6}\\left[\\frac{\\rho^4}{4}\\right]_0^3 = 2\\pi\\left(\\frac{1/4}{2}\\right)\\left(\\frac{81}{4}\\right) = \\frac{81\\pi}{16} \\quad [+4].$$ Centroid height: $\\bar{z} = \\frac{81\\pi/16}{9\\pi(2-\\sqrt{3})} = \\frac{9}{16(2-\\sqrt{3})} = \\frac{9(2+\\sqrt{3})}{16}$ **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 360 190" style="width:100%;height:auto;max-width:360px;" role="img" aria-label="Cross-section of spherical cone solid E in rz-plane" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arr-m2011-q7s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="360" height="190" rx="8" fill="#ffffff"/>
            <line x1="60" y1="162" x2="245" y2="162" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q7s)"/>
            <line x1="120" y1="175" x2="120" y2="18" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-m2011-q7s)"/>
            <!-- Sector of circle radius 115 from z-axis (angle 30 deg = pi/6) -->
            <path d="M 120 162 L 120 47 A 115 115 0 0 1 177.5 62.4 Z" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="2.2"/>
            <path d="M 120 112 A 50 50 0 0 1 145 118.7" fill="none" stroke="#dc2626" stroke-width="1.8"/>
            <text x="129" y="108" fill="#dc2626" font-size="10.5" font-weight="700">φ = π/6</text>
            <text x="182" y="64" fill="#5b21b6" font-size="10" font-weight="700">ρ = 3</text>
            <text x="160" y="122" fill="#0f172a" font-size="10">z = √3 r</text>
            <text x="126" y="25" fill="#0f172a" font-size="11">z</text>
            <text x="250" y="166" fill="#0f172a" font-size="11">r</text>
            <text x="220" y="92" fill="#334155" font-size="10">0 ≤ ρ ≤ 3</text>
            <text x="220" y="108" fill="#334155" font-size="10">0 ≤ φ ≤ π/6</text>
            <text x="220" y="124" fill="#334155" font-size="10">0 ≤ θ ≤ 2π</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 7: Cross-section of solid E in the rz-plane showing 0 ≤ ρ ≤ 3 and 0 ≤ φ ≤ π/6.",
            zh: "解答圖 7：立體 E 在 rz 平面的剖面圖，顯示 0 ≤ ρ ≤ 3 與 0 ≤ φ ≤ π/6。"
          },
          finalAnswer:
            "(a) $0\\le\\rho\\le 3,\\; 0\\le\\phi\\le\\frac{\\pi}{6},\\; 0\\le\\theta\\le 2\\pi$; (b) $V = 9\\pi(2 - \\sqrt{3})$, $M_{xy} = \\frac{81\\pi}{16}$, $\\bar{z} = \\frac{9(2+\\sqrt{3})}{16}$."
        }
      },

      // ----------------------------------------------------------------------
      // Q8 (15 marks, written): Conservative Vector Field, Potential & Green's Theorem
      // ----------------------------------------------------------------------
      {
        id: "m2011-p-q8",
        number: 8,
        title: "Conservative Vector Fields, Potential Function & Green's Theorem",
        marks: 15,
        topic: "Line Integrals & Green's Theorem",
        type: "written",
        stem: "This problem examines conservative line integrals and Green's Theorem on planar domains.",
        parts: [
          {
            label: "(a)",
            marks: 4,
            text: "Consider $\\mathbf{F}_1(x, y) = (3x^2 y + 2y)\\mathbf{i} + (x^3 + 2x - 4y)\\mathbf{j}$. Verify that $\\mathbf{F}_1$ is conservative on $\\mathbb{R}^2$, and find a scalar potential function $\\Phi(x, y)$ such that $\\nabla\\Phi = \\mathbf{F}_1$ and $\\Phi(0, 0) = 0$."
          },
          {
            label: "(b)",
            marks: 4,
            text: "Use $\\Phi$ from part (a) to evaluate $\\displaystyle \\int_C \\mathbf{F}_1 \\cdot d\\mathbf{r}$ along the curve $C$ parametrized by $\\mathbf{r}(t) = \\left\\langle \\cos t, \\; \\frac{t}{\\pi} + \\sin t \\right\\rangle$ for $0 \\le t \\le \\pi$."
          },
          {
            label: "(c)",
            marks: 7,
            text: "Now consider a **distinct, non-conservative** vector field $\\mathbf{F}_2(x, y) = (-y^3 + e^x)\\mathbf{i} + (x^3 + \\cos y)\\mathbf{j}$, and let $\\Gamma$ be the boundary of the unit disk $D = \\{(x,y) : x^2 + y^2 \\le 1\\}$ oriented **counterclockwise**. Verify that $\\mathbf{F}_2$ is not conservative and use **Green's Theorem** to evaluate $\\displaystyle \\oint_\\Gamma \\mathbf{F}_2 \\cdot d\\mathbf{r}$."
          }
        ],
        solution: {
          steps: [
            "**(a) Conservative test & potential [+4]:** Let $P_1 = 3x^2 y + 2y$ and $Q_1 = x^3 + 2x - 4y$. Both are $C^1$ on simply connected $\\mathbb{R}^2$, and $(P_1)_y = 3x^2 + 2 = (Q_1)_x$, so $\\mathbf{F}_1$ is conservative **[+1.5]**. Integrate $\\Phi_x = P_1$: $\\Phi(x,y) = x^3 y + 2xy + h(y)$. Differentiate wrt $y$: $\\Phi_y = x^3 + 2x + h'(y) = x^3 + 2x - 4y \\implies h'(y) = -4y \\implies h(y) = -2y^2 + C$. With $\\Phi(0,0)=0$, $\\Phi(x,y) = x^3 y + 2xy - 2y^2$ **[+2.5]**.",
            "**(b) Line integral via potential [+4]:** Endpoints: $\\mathbf{r}(0) = (1, 0)$ and $\\mathbf{r}(\\pi) = (-1, 1)$ **[+1.5]**. By the Fundamental Theorem of Line Integrals: $$\\int_C \\mathbf{F}_1 \\cdot d\\mathbf{r} = \\Phi(-1, 1) - \\Phi(1, 0) = \\left[(-1)^3(1) + 2(-1)(1) - 2(1)^2\\right] - 0 = -1 - 2 - 2 = -5 \\quad [+2.5].$$",
            "**(c) Non-conservativeness & Green's Theorem [+7]:** For $\\mathbf{F}_2 = \\langle P_2, Q_2\\rangle = \\langle -y^3+e^x, \\; x^3+\\cos y\\rangle$: $(P_2)_y = -3y^2$ and $(Q_2)_x = 3x^2$. Since $(Q_2)_x - (P_2)_y = 3(x^2+y^2) \\ne 0$, $\\mathbf{F}_2$ is **not conservative** **[+2]**.",
            "Since $\\Gamma = \\partial D$ is positively oriented (CCW) and $P_2, Q_2$ are $C^1$ throughout $D$, Green's Theorem gives: $$\\oint_\\Gamma \\mathbf{F}_2\\cdot d\\mathbf{r} = \\iint_D 3(x^2 + y^2)\\,dA = \\int_0^{2\\pi} \\int_0^1 (3r^2)\\,r\\,dr\\,d\\theta = 2\\pi \\left[\\frac{3r^4}{4}\\right]_0^1 = \\frac{3\\pi}{2} \\quad [+5].$$"
          ],
          finalAnswer:
            "(a) $\\Phi(x, y) = x^3 y + 2xy - 2y^2$; (b) $-5$; (c) Non-conservative since $Q_x - P_y = 3(x^2+y^2)\\ne 0$, $\\oint_\\Gamma \\mathbf{F}_2\\cdot d\\mathbf{r} = \\frac{3\\pi}{2}$."
        }
      }
    ]
  }
};
