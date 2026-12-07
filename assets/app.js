(function () {
  window.COURSE_STAGES = [
    { id: 'all', name: '全部 19 大专题' },
    { id: 's0', name: '阶段〇：计算机基础（网络/OS/算法）' },
    { id: 's1', name: '阶段一：Java 核心与 JVM' },
    { id: 's2', name: '阶段二：Java 后端、Spring 与设计模式' },
    { id: 's3', name: '阶段三：核心中间件全家桶' },
    { id: 's4', name: '阶段四：AI、商业架构与系统设计面经' }
  ];

  window.COURSE_CHAPTERS = [
    // 阶段〇：计算机基础
    {
      id: '00e-network',
      stage: 's0',
      file: '00e-cs-network.html',
      num: '01',
      badge: '阶段〇 · 计网',
      badgeClass: 'rose',
      title: '计算机网络深度通关：TCP 三次握手/四次挥手、拥塞控制与 HTTPS 原理',
      desc: '输入 URL 全过程、TCP/IP 四层、三次握手与四次挥手状态机（2MSL/TIME_WAIT/CLOSE_WAIT 排查）、滑动窗口与拥塞控制、HTTP 1~3 演进与 TLS 证书握手。',
      projectTag: '对应简历“计算机基础” + 支付回调短连接/HTTPS 签名验签',
      keywords: '计算机网络 tcp udp 三次握手 四次挥手 time_wait close_wait 2msl 拥塞控制 滑动窗口 http https tls dns arp'
    },
    {
      id: '00f-os-linux',
      stage: 's0',
      file: '00f-cs-os-linux.html',
      num: '02',
      badge: '阶段〇 · OS & Linux',
      badgeClass: 'rose',
      title: '操作系统与 Linux 线上排障：进程线程、死锁、epoll 多路复用与零拷贝',
      desc: '进程/线程/虚拟线程、IPC 6 大通信、死锁 4 条件与有序锁破局、虚拟内存 TLB、BIO/NIO/epoll LT·ET 与零拷贝 sendfile/mmap、CPU 100% 线上排查命令行。',
      projectTag: '对应简历“操作系统与 Linux” + top/jstack 排障',
      keywords: '操作系统 linux 进程 线程 协程 死锁 虚拟内存 bio nio epoll lt et 零拷贝 sendfile mmap top jstack free'
    },
    {
      id: '00g-dsa',
      stage: 's0',
      file: '00g-dsa-leetcode-hot.html',
      num: '03',
      badge: '阶段〇 · 数据结构算法',
      badgeClass: 'rose',
      title: '数据结构与校招高频算法母题：LRU 缓存、快排、堆 Top K 与 Hot 15 模板',
      desc: '栈/单调栈/队列/堆/BST/Trie/并查集选型；快排归并堆排稳定性与手写随机 Pivot 快排；手写 O(1) LRU Cache 源码；校招面经最高频 12 类手撕题套路。',
      projectTag: '对应简历“数据结构与算法 + 蓝桥杯” + 手撕编码',
      keywords: '数据结构 算法 leetcode lru 快排 归并 堆 topk 链表 二分 滑动窗口 动态规划 单调栈'
    },

    // 阶段一：Java 核心
    {
      id: '00a-java-base',
      stage: 's1',
      file: '00a-java-oop-core.html',
      num: '04',
      badge: '阶段一 · Java 核心',
      badgeClass: 'green',
      title: 'Java 基础与现代语法全解：缓存池、反射、动态代理、BigDecimal 与 SPI',
      desc: 'Integer -128~127 缓存、String 不可变与常量池、BigDecimal equals vs compareTo 坑、try-finally 返回陷阱、反射、JDK vs CGLIB 动态代理、自定义注解与 Stream。',
      projectTag: '双项目通用：Response<T> / BaseDiscountStrategy / 反射代理底座',
      keywords: 'java 基础 integer string bigdecimal 值传递 深拷贝 浅拷贝 finally 反射 动态代理 jdk cglib 注解 spi stream'
    },
    {
      id: '00b-collections',
      stage: 's1',
      file: '00b-java-collections-jvm.html',
      num: '05',
      badge: '阶段一 · 集合源码',
      badgeClass: 'green',
      title: 'Java 集合框架底层源码全解：HashMap 1.7/1.8 扩容红黑树与并发集合',
      desc: 'ArrayList 1.5 倍扩容、HashMap JDK 1.7 头插死循环 vs JDK 1.8 尾插高低位拆链扩容、0.75 负载因子、ConcurrentHashMap 桶锁、Fail-Fast 与阻塞队列。',
      projectTag: '一面高频：HashMap / LinkedHashMap LRU / BlockingQueue',
      keywords: '集合 arraylist hashmap 1.7 1.8 红黑树 扩容 头插法 死循环 concurrenthashmap blockingqueue fail-fast'
    },
    {
      id: '04-java',
      stage: 's1',
      file: '04-java-concurrent-jvm.html',
      num: '06',
      badge: '阶段一 · 并发与 JVM',
      badgeClass: 'green',
      title: 'Java 21 并发编程与 JVM 虚拟机深度全解：CAS/AQS/GC 三色标记与压测',
      desc: '线程 6 状态、JMM 与 volatile、CAS 三大缺陷与 ABA、AQS 队列源码、ThreadLocal 弱引用泄漏、虚拟线程 Pinning；类加载双亲委派何时打破、G1/ZGC 与参数调优。',
      projectTag: '双项目并发与内存底座：CountDownLatch 压测 / G1GC',
      keywords: '并发 jvm volatile synchronized cas aba aqs reentrantlock threadlocal 虚拟线程 双亲委派 gc 三色标记 g1 zgc'
    },

    // 阶段二：Java 后端、Spring 与设计模式
    {
      id: '00c-web-http',
      stage: 's2',
      file: '00c-web-http-mvc.html',
      num: '07',
      badge: '阶段二 · Web 与安全',
      badgeClass: '',
      title: 'Java Web、Spring MVC 9 步链路与前后端安全攻防（XSS/CSRF/JWT）',
      desc: 'DispatcherServlet 完整调度链路、Filter vs Interceptor vs AOP 嵌套顺序、Cookie/Session/JWT 安全演进、XSS/CSRF/重放攻击防线与 Long 主键 JS 精度丢失治理。',
      projectTag: '双项目接口安全：RestController / RestControllerAdvice / CORS',
      keywords: 'web spring mvc dispatcherservlet filter interceptor aop cookie session jwt xss csrf 跨域 long精度'
    },
    {
      id: '00d-mybatis',
      stage: 's2',
      file: '00d-mybatis-data-access.html',
      num: '08',
      badge: '阶段二 · 持久层机制',
      badgeClass: '',
      title: '从 JDBC 连接池到 MyBatis-Plus 底层架构：#{}防注入、缓存坑与分页插件',
      desc: 'HikariCP 连接池调优、MyBatis MapperProxy 动态代理与四大执行对象、#{} vs ${}、N+1 联查优化、一二级缓存脏读陷阱、MyBatis-Plus 插件与 PO/Entity/DTO。',
      projectTag: '持久层实战：TradeOrderPO / LambdaQueryWrapper / 原生XML',
      keywords: 'jdbc hikaricp mybatis mapperproxy #{} ${} 动态sql n+1 一级缓存 二级缓存 插件 mybatis-plus dto'
    },
    {
      id: '05-spring',
      stage: 's2',
      file: '05-spring-security-ddd.html',
      num: '09',
      badge: '阶段二 · Spring 全家桶',
      badgeClass: '',
      title: 'Spring Boot 3 自动装配、三级缓存、事务 7 传播/7 失效与 Security JWT',
      desc: 'Starter 自动装配与 @Conditional、Bean 9 步生命周期、三级缓存为什么不能两级解决 AOP 循环依赖、@Transactional 传播级别与失效坑、Security 链与 DDD ArchUnit。',
      projectTag: '双项目骨架：AutoConfiguration / 事务边界 / JwtAuthFilter / ArchUnit',
      keywords: 'spring boot 自动装配 starter bean生命周期 三级缓存 循环依赖 事务 传播 requires_new nested 失效 security jwt ddd archunit'
    },
    {
      id: '05b-patterns',
      stage: 's2',
      file: '05b-design-patterns.html',
      num: '10',
      badge: '阶段二 · 设计模式',
      badgeClass: '',
      title: '设计模式与 SOLID 原则：用真实项目案例学透单例 DCL、策略、责任链与状态机',
      desc: '开闭与依赖倒置原则、手写双重检查锁 DCL 单例、工厂/建造者/代理/适配器，以及项目里真正落地的策略+工厂、责任链、状态机与事件驱动模式。',
      projectTag: '对应简历“策略模式、责任链、状态机”真实代码',
      keywords: '设计模式 solid 单例 dcl 工厂 建造者 代理 适配器 策略模式 责任链 状态机 模板方法 观察者'
    },

    // 阶段三：核心中间件全家桶
    {
      id: '01-redis',
      stage: 's3',
      file: '01-redis-mastery.html',
      num: '11',
      badge: '阶段三 · 重磅 Redis',
      badgeClass: 'rose',
      title: 'Redis 全面通关指南：底层结构、持久化、高可用集群、Redisson 与 Lua 库存',
      desc: '可替代网课的 30KB 完整指南：5+3 结构与编码、IO 多路复用、Bitmap 人群标签、Lua 扣减与 M8 真实 Bug、穿透击穿雪崩、双写一致性、看门狗、RDB/AOF 与 Cluster。',
      projectTag: '拼团项目：StockGateImpl / ActivityRepositoryImpl / 人群 Bitmap',
      keywords: 'redis bitmap lua redisson rlock 分布式锁 看门狗 持久化 rdb aof 穿透 击穿 雪崩 一致性 哨兵 集群'
    },
    {
      id: '02-mysql',
      stage: 's3',
      file: '02-mysql-innodb-tx.html',
      num: '12',
      badge: '阶段三 · MySQL & 分库',
      badgeClass: 'amber',
      title: 'MySQL 8 & InnoDB 深度精讲：日志两阶段提交、MVCC 幻读、锁优化与分库分表',
      desc: 'Buffer Pool + Redo/Undo/Binlog 2PC 一致性、B+ 树聚簇与 ICP 索引下推、EXPLAIN 全字段、RR 幻读解法、行锁间隙锁临键锁死锁排查、游标分页与分库分表不停机扩容。',
      projectTag: '双项目核心库：trade_order / 异构索引 / Flyway / PostgreSQL 对比',
      keywords: 'mysql innodb buffer pool redo undo binlog 2pc b+树 explain mvcc 幻读 间隙锁 临键锁 死锁 分库分表'
    },
    {
      id: '03-rabbitmq',
      stage: 's3',
      file: '03-rabbitmq-outbox.html',
      num: '13',
      badge: '阶段三 · 消息队列',
      badgeClass: 'amber',
      title: 'RabbitMQ、分布式事务与三大 MQ 选型对比全解（Outbox + Inbox + DLX）',
      desc: '4 种交换机路由、RabbitMQ vs RocketMQ vs Kafka 深度选型对比、Confirm+Return 回调、DLX 死信、Outbox 租约状态机+指数退避与消息丢失/重复/乱序/积压全解。',
      projectTag: '拼团项目：OutboxDispatcher / RabbitConfig / IssueCouponPackCmdExe',
      keywords: 'rabbitmq kafka rocketmq 选型 amqp confirm return dlx 死信 outbox inbox 乱序 积压 分布式事务 2pc tcc saga'
    },
    {
      id: '06-cloud',
      stage: 's3',
      file: '06-cloud-sentinel-xxljob.html',
      num: '14',
      badge: '阶段三 · 微服务与分布基础',
      badgeClass: 'amber',
      title: '微服务治理、CAP 理论、Nacos AP/CP、Sentinel/XXL-JOB 与雪花分布式 ID',
      desc: 'CAP 与 BASE 最终一致、Nacos AP Distro vs CP Raft 与配置长轮询、OpenFeign 超时重试幂等坑、Sentinel 算法与熔断、XXL-JOB 分片广播与 Snowflake 64 位防时钟回拨。',
      projectTag: '微服务基建：Nacos / Sentinel / TradeJobHandler / BizMetrics',
      keywords: '微服务 cap base nacos ap cp distro raft openfeign sentinel xxl-job 分片 snowflake 雪花算法 时钟回拨 prometheus'
    },
    {
      id: '10-middleware',
      stage: 's3',
      file: '10-middleware-nginx-pgvector-aviator.html',
      num: '15',
      badge: '阶段三 · 网关与扩展中间件',
      badgeClass: 'amber',
      title: '中间件补全：Nginx 反向代理与负载均衡、PgVector 向量库与 Aviator 引擎',
      desc: 'Nginx 正反向代理、动静分离、4 大负载均衡与关闭 SSE 代理缓冲实战、PostgreSQL pgvector HNSW 向量索引原理，以及 Aviator 字节码热规则与沙箱防 RCE 注入。',
      projectTag: '双项目扩展：Nginx 云端部署 / PgVectorStore / AviatorExprEvaluator',
      keywords: 'nginx 反向代理 负载均衡 sse proxy_buffering pgvector 向量 aviator 规则引擎 沙箱'
    },

    // 阶段四：AI、商业架构与系统设计实战
    {
      id: '07-ai',
      stage: 's4',
      file: '07-ai-agent-springai-rag.html',
      num: '16',
      badge: '阶段四 · AI 应用全栈',
      badgeClass: 'rose',
      title: 'AI 应用开发全栈实战：PipeScope 架构、MCP、企业级 RAG 与 Agent 护栏',
      desc: '全面对齐 PipeScope 简历每行要点：Spring AI Alibaba、MCP 协议、混合检索 RAG + Rerank + 上下文裁剪、ReAct StateGraph、ToolPolicy + HITL 版本锁、租约恢复与 Ollama。',
      projectTag: 'PipeScope 项目：Spring AI 1.1.8 / MCP / PgVector / ToolPolicy / HITL',
      keywords: 'spring ai alibaba mcp agent rag pgvector hybrid rerank react stategraph toolpolicy hitl 租约恢复 ollama'
    },
    {
      id: '08-business',
      stage: 's4',
      file: '08-commerce-ledger-business.html',
      num: '17',
      badge: '阶段四 · 真实商业架构',
      badgeClass: 'rose',
      title: '商业交易精讲：券包部分退款尾差、限时反核销与不可变清结算对账系统',
      desc: '直接对标美团/抖音（goodlife/v1）与支付宝账务中台，带 5 张高清工程蓝图，手把手吃透末行尾差、四道锁反核销、红字冲正不可变账本与三方资金守恒对账。',
      projectTag: '拼团项目 v2.0 核心业务闭环（附 5 张高清工程蓝图）',
      keywords: '部分退款 尾差 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '11-sysdesign',
      stage: 's4',
      file: '11-system-design-qa.html',
      num: '18',
      badge: '阶段四 · 系统设计与面经',
      badgeClass: 'rose',
      title: '大厂系统设计场景题 & 两大核心项目 30 分钟高分面试实战讲稿',
      desc: '高并发秒杀系统五层防线、订单 15 分钟自动关闭 4 方案对比、接口幂等 6 大手段、短链接 62 进制与 302 原因，以及双项目连环追问完整口述模板！',
      projectTag: '校招二三面决胜：场景设计 + 双项目深度口述讲稿',
      keywords: '系统设计 秒杀 延迟关单 幂等 短链接 301 302 面试 讲稿 自我介绍 项目难点'
    },
    {
      id: '09-eng',
      stage: 's4',
      file: '09-engineering-docker-vue.html',
      num: '19',
      badge: '阶段四 · 全栈工程排障',
      badgeClass: '',
      title: '全栈工程基建与排障手册：Maven、Docker Compose、Testcontainers 与 Vue 3',
      desc: 'Maven 多模块构建、Docker 容器网络与健康检查、Testcontainers / Embedded Postgres 真实容器集成测试、Vue 3 + React/Three.js + Python Worker 协同与本地排错。',
      projectTag: '双项目工程化：docker-compose / ConcurrencyIT / Vue 3 / React+Three.js',
      keywords: 'maven docker compose testcontainers vue3 pinia axios react threejs python worker 排障'
    }
  ];

  const savedTheme = localStorage.getItem('study_blog_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('study_blog_theme', next);
    updateThemeBtn();
  };

  function updateThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? '☀️ 浅色阅读' : '🌙 夜间模式';
  }

  window.toggleDone = function (chapterId) {
    const key = 'study_done_' + chapterId;
    const next = localStorage.getItem(key) === '1' ? '0' : '1';
    localStorage.setItem(key, next);
    renderDoneState(chapterId);
  };

  function renderDoneState(chapterId) {
    const btn = document.getElementById('mark-done-btn');
    if (!btn) return;
    const done = localStorage.getItem('study_done_' + chapterId) === '1';
    btn.textContent = done ? '✅ 已学完本专题（点击取消）' : '⬜ 标记本专题为已学完';
    btn.classList.toggle('btn-primary', !done);
  }

  function injectChrome() {
    const isChapter = !!document.body.getAttribute('data-chapter');
    const homeHref = isChapter ? '../index.html' : 'index.html';
    const topbar = document.getElementById('site-topbar');
    if (topbar) {
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">学</span>
          <span>Java 全栈与 AI 面试百科</span>
        </a>
        <div class="topbar-actions">
          ${isChapter ? `<a class="btn" href="${homeHref}">🏠 返回 5 阶段总览</a>` : ''}
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    const curId = document.body.getAttribute('data-chapter');
    if (sidebar) {
      const stages = window.COURSE_STAGES.filter(s => s.id !== 'all');
      const groupedHtml = stages.map(st => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span>${ch.num}. ${ch.title.split('：')[0]}</span>
            <span style="font-size:12px;color:var(--success);font-weight:800;">${done}</span>
          </a>`;
        }).join('');
        return `<div class="side-title" style="margin-top:14px;">${st.name}</div>${rows}`;
      }).join('');
      sidebar.innerHTML = groupedHtml;
    }

    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const idx = window.COURSE_CHAPTERS.findIndex(c => c.id === curId);
      const prev = idx > 0 ? window.COURSE_CHAPTERS[idx - 1] : null;
      const next = idx < window.COURSE_CHAPTERS.length - 1 ? window.COURSE_CHAPTERS[idx + 1] : null;
      footer.className = 'article-footer';
      footer.innerHTML = `
        <div>${prev ? `<a class="btn" href="${prev.file}">← 上一章：${prev.num}. ${prev.title.split('：')[0]}</a>` : `<a class="btn" href="../index.html">← 返回首页</a>`}</div>
        <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本专题为已学完</button>
        <div>${next ? `<a class="btn" href="${next.file}">下一章：${next.num}. ${next.title.split('：')[0]} →</a>` : `<a class="btn" href="../index.html">全部学完 · 回首页 →</a>`}</div>
      `;
      renderDoneState(curId);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    updateThemeBtn();

    const bar = document.getElementById('progress-bar');
    if (bar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
      });
    }

    const toc = document.getElementById('toc-list');
    const article = document.querySelector('.article');
    if (toc && article) {
      const headings = article.querySelectorAll('h2, h3');
      headings.forEach((hd, idx) => {
        if (!hd.id) hd.id = 'sec-' + idx;
        const a = document.createElement('a');
        a.href = '#' + hd.id;
        a.textContent = hd.textContent;
        if (hd.tagName === 'H3') a.classList.add('h3');
        toc.appendChild(a);
      });
      const links = toc.querySelectorAll('a');
      window.addEventListener('scroll', () => {
        let current = '';
        headings.forEach(hd => {
          if (window.scrollY >= hd.offsetTop - 110) current = hd.id;
        });
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
      });
    }

    document.querySelectorAll('.code-wrap').forEach(wrap => {
      const btn = wrap.querySelector('.copy-btn');
      const code = wrap.querySelector('pre');
      if (!btn || !code) return;
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.innerText);
          btn.textContent = '已复制 ✓';
          setTimeout(() => (btn.textContent = '复制代码'), 1600);
        } catch {
          btn.textContent = '复制失败';
        }
      });
    });

    document.querySelectorAll('.qa-q').forEach(q => {
      q.addEventListener('click', () => {
        const card = q.closest('.qa-card');
        card.classList.toggle('open');
        const icon = q.querySelector('.qa-icon');
        if (icon) icon.textContent = card.classList.contains('open') ? '收起 ▲' : '看解析 ▼';
      });
    });
  });
})();
