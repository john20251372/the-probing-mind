import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EP01 世界是意识的产物 — The Probing Mind",
  description:
    "量子物理、Donald Hoffman、杨定一——三条完全不同的道路，指向同一个结论。",
};

export default function EpisodeConsciousness() {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "10rem clamp(1.5rem, 5vw, 2rem) 6rem",
      }}
    >
      {/* Header */}
      <section className="fade-in" style={{ marginBottom: "3rem" }}>
        <div
          style={{
            display: "flex",
            gap: "2rem",
            marginBottom: "1.5rem",
            alignItems: "baseline",
          }}
        >
          <span className="meta" style={{ color: "var(--color-accent)" }}>
            EP01
          </span>
          <span className="meta">2026.02.07</span>
          <span className="meta">~9 min</span>
        </div>
        <h1 style={{ marginBottom: "1rem" }}>世界是意识的产物</h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "13px",
            color: "var(--color-muted)",
            letterSpacing: "0.05em",
          }}
        >
          量子物理 · Donald Hoffman · 杨定一 · Oneness · Meister Eckhart
        </p>
      </section>

      {/* Video */}
      <section className="fade-in" style={{ marginBottom: "4rem" }}>
        <div className="video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="世界是意识的产物 — The Probing Mind EP01"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      <div className="divider" />

      {/* Pull Quote */}
      <section className="fade-in">
        <p className="pull-quote">
          你的观测行为，改变了物理现实。
        </p>
      </section>

      <div className="divider" />

      {/* Full Script */}
      <section
        className="fade-in prose"
        style={{
          maxWidth: "680px",
          margin: "0 auto",
        }}
      >
        <p className="meta" style={{ marginBottom: "2.5rem" }}>
          Full Transcript
        </p>

        <p>
          你有没有过这样的时刻——某个普通的下午，阳光照在手上，你突然觉得这一切不太真实？不是恐惧，不是怀疑，而是一种非常安静的直觉：这个世界，好像不是它表面看起来的样子。
        </p>

        <p>
          我在Columbia读生物学PhD的时候，天天泡在实验室里。科学训练教你相信可测量的东西、可重复的实验。但越深入，你越会碰到一些让你安静下来的问题——那些实验本身回答不了的问题。
        </p>

        <p>
          今天我想聊的，就是这样一个问题：这个世界到底是什么？或者更准确地说——是什么在"生成"这个世界？
        </p>

        <p>
          我们从一个一百年前的实验说起。
          <span className="english-term">Double-slit experiment</span>
          ，双缝实验。
        </p>

        <p>
          一个光子，你让它穿过两条缝。按常识，它应该选一条走。但实验结果是——它同时穿过了两条缝，跟自己发生了干涉。像波一样。
        </p>

        <p>
          更诡异的是：你一旦放一个探测器去"看"它走了哪条缝，干涉条纹就消失了。它立刻从波变成了粒子。
        </p>

        <p>你的观测行为，改变了物理现实。</p>

        <p>
          <span className="english-term">Richard Feynman</span>
          说过，这个实验包含了量子力学全部的秘密。我以前觉得这是物理学家的修辞手法，后来慢慢觉得——他是认真的。
        </p>

        <p>
          那这意味着什么？加州大学的认知科学家
          <span className="english-term">Donald Hoffman</span>
          给了一个我觉得非常优美的框架，叫
          <span className="english-term">
            Interface Theory of Perception
          </span>
          。
        </p>

        <p>
          他的核心观点是：进化并没有让我们看到真相。恰恰相反——那些能更精确感知客观现实的生物，在自然选择中被淘汰了。活下来的是那些擅长构建"有用界面"的生物。
        </p>

        <p>
          他打了一个比方：你电脑桌面上的那个蓝色文件夹图标，你不会以为电脑里面真的有一个蓝色的小方块吧？图标是界面，背后是晶体管和电路的运作。
        </p>

        <p>
          <span className="english-term">Hoffman</span>
          说，我们看到的三维空间、线性时间、坚硬的物质——全部是界面。是意识为了"运行"自己创造的用户界面。
        </p>

        <p>
          这个观点第一次听起来很疯狂。但
          <span className="english-term">Hoffman</span>
          不是在做哲学猜想，他用进化博弈论和数学建模做了严格论证。这是可以被证伪的科学理论。
        </p>

        <p>
          到这里，一个自然的问题浮出来了：如果我们看到的一切都是界面，那界面背后是什么？
        </p>

        <p>在我的理解框架里，答案是——意识。</p>

        <p>不是你的意识，不是我的意识，而是意识本身。</p>

        <p>
          杨定一博士在《全部的你》里有一句话，我第一次读到的时候停了很久。他说：你不是在意识里面，意识在你里面——更准确地说，你就是意识。
        </p>

        <p>
          他的思路非常清晰：我们习惯了把自己当成一个"在世界里"的个体，一个主体在观察一个客体。但这个主客分离本身，可能就是最根本的幻觉。
        </p>

        <p>
          你有没有注意到，无论你经历什么——快乐、痛苦、思考、睡眠——有一个东西从来没有变过？那就是"知道"这一切正在发生的那个觉知。念头在变，情绪在变，身体在变，但那个觉知本身，它不生不灭。
        </p>

        <p>
          杨定一说，那个觉知，就是你真正的身份。不是念头，不是情绪，不是身体，而是承载这一切的那个"场"。
        </p>

        <p>这跟量子物理指向的方向，惊人地一致。</p>

        <p>
          <span className="english-term">Erwin Schrödinger</span>
          ——量子力学的奠基人之一——晚年在
          《<span className="english-term">Mind and Matter</span>》
          这本书里写过一句话：
        </p>

        <blockquote>
          Consciousness is a singular of which the plural is unknown.
          <br />
          意识是单数的，它没有复数形式。
        </blockquote>

        <p>
          他认为我们每个人体验到的个体意识，其实是同一个宇宙意识在通过不同的视角观看自己。
        </p>

        <p>
          <span className="english-term">Max Planck</span>
          ，量子理论的真正开创者，说得更直接：
        </p>

        <blockquote>
          I regard consciousness as fundamental. I regard matter as derivative
          from consciousness.
          <br />
          我认为意识是根本的，物质是意识的派生物。
        </blockquote>

        <p>
          你注意到了吗？这些不是哲学家或灵修导师的话。这是物理学家，用数学和实验说话的人。他们沿着一条完全不同的道路，走到了和东方智慧同一扇门前。
        </p>

        <p>我知道你可能在想：这不就是高级版的心灵鸡汤吗？</p>

        <p>不是。</p>

        <p>
          心灵鸡汤告诉你"一切都会好的"。我说的是——"一切"这个概念本身就是意识的构建。好与不好的区分，也是界面。
        </p>

        <p>
          这也不是让你消极或出世。恰恰相反。当你真正理解万物一体的时候，你会变得更投入，而不是更疏离。因为你伤害任何东西，都是在伤害自己。你帮助任何人，都是在帮助自己。这不是道德说教，这是对现实结构的描述。
        </p>

        <p>杨定一反复说的一句话是：这一切，比你想的简单得多。</p>

        <p>
          我觉得他是对的。我们的困惑不是因为真相太复杂，而是因为我们的念头太多、太吵，把一个本来很单纯的事情搞复杂了。意识不需要被"发现"，它一直在这里。就像你不需要去寻找你的眼睛——你一直在用它看。
        </p>

        <p>所以我的理解是这样的——</p>

        <p>
          这个世界不是物质的产物。物质是意识的产物。空间是意识创造来体验"分离"的。时间是意识创造来体验"变化"的。而你和我，是同一个意识在通过不同的窗口看同一场梦。
        </p>

        <p>
          我没办法"证明"这一点，就像你没办法证明你现在是醒着而不是在做梦。但这个框架让我对世界保持敬畏，让我对他人感到连接而不是隔阂，让我对自己的生命有一种很深的感恩。
        </p>

        <p>
          这些态度本身，无论这个框架最终是不是"对的"，都值得拥有。
        </p>

        <blockquote>
          The eye with which I see God is the same eye with which God sees me.
          <br />— Meister Eckhart
        </blockquote>

        <p>
          我看见世界的那只眼睛，就是世界看见我的那只眼睛。
        </p>

        <p>也许你一直都知道这件事。只是暂时忘了。</p>

        <p style={{ color: "var(--color-muted)", marginTop: "3rem" }}>
          我是Jiang。这里是The Probing Mind。我们下次继续。
        </p>
      </section>

      <div className="divider" style={{ marginTop: "4rem" }} />

      {/* Back link */}
      <div
        style={{ textAlign: "center", marginTop: "2rem", marginBottom: "2rem" }}
      >
        <a
          href="/"
          className="nav-link"
          style={{ fontSize: "13px" }}
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
