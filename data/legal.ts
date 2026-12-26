import type { Localized } from "@/lib/i18n";

export interface LegalSection {
  heading: Localized;
  body: Localized[];
}

export interface PrivacyDoc {
  updated: Localized;
  intro: Localized;
  sections: LegalSection[];
}

const contactSection: LegalSection = {
  heading: { en: "Contact", zh: "联系我们" },
  body: [
    {
      en: "For any privacy-related question, email ayylchyql@gmail.com.",
      zh: "如有任何隐私相关问题，请联系 ayylchyql@gmail.com。",
    },
  ],
};

const childrenSection: LegalSection = {
  heading: { en: "Children's privacy", zh: "儿童隐私" },
  body: [
    {
      en: "The app is not directed to children under 13 and does not knowingly collect their personal information.",
      zh: "本 App 不面向 13 岁以下儿童，也不会有意收集儿童的个人信息。",
    },
  ],
};

const changesSection: LegalSection = {
  heading: { en: "Changes to this policy", zh: "政策变更" },
  body: [
    {
      en: "If this policy changes, we will post the revised version on this page and update the date above.",
      zh: "如本政策有更新，我们会在此页面发布修订后的版本，并更新上方日期。",
    },
  ],
};

export const privacy: Record<string, PrivacyDoc> = {
  budget: {
    updated: { en: "Last updated: December 26, 2026", zh: "最后更新：2026 年 12 月 26 日" },
    intro: {
      en: "M Budget (iPhone, iPad and Android) keeps your data on your device. Only if you sign in to an M Budget account are your email address, backups and shared ledgers stored on our servers in the European Union. We never sell your data or use it for advertising.",
      zh: "M Budget（iPhone、iPad 与安卓）把你的数据保存在你的设备上。只有当你登录 M Budget 账号时，你的邮箱、备份和共享账本才会存放在我们位于欧盟的服务器上。我们绝不出售你的数据，也不用于广告。",
    },
    sections: [
      {
        heading: { en: "Information we collect", zh: "我们收集的信息" },
        body: [
          {
            en: "M Budget has no analytics, advertising, or tracking SDKs. It only stores what you enter yourself — transactions, accounts, budgets, category names, an optional display name, and any receipt photos or voice notes you attach. If you sign in to an M Budget account (optional), we also store your email address. Unless you sign in, none of this is uploaded to our servers.",
            zh: "M Budget 没有接入任何分析、广告或追踪 SDK，只保存你自己录入的内容 —— 交易、账户、预算、分类名、可选的显示名，以及你附加的收据照片或语音备注。如果你登录 M Budget 账号（可选），我们还会保存你的邮箱。不登录账号，这些信息都不会上传到我们的服务器。",
          },
        ],
      },
      {
        heading: { en: "Storage, sync & backup", zh: "数据存储、同步与备份" },
        body: [
          {
            en: "iPhone / iPad: data is stored on your device with Apple's SwiftData. If you turn on iCloud sync, it syncs between your own devices through Apple's CloudKit private database and iCloud Drive backups — held in your private iCloud storage and not accessible to the developer.",
            zh: "iPhone / iPad：数据通过 Apple 的 SwiftData 存储在设备本地。若你开启 iCloud 同步，数据通过 Apple 的 CloudKit 私有数据库和 iCloud 云盘备份在你自己的设备间同步 —— 存于你的私人 iCloud 空间，开发者无法访问。",
          },
          {
            en: "Android: data is stored on your device in a local database. If Google backup is turned on in your system settings, Android backs up the app's data, encrypted, to your own Google account so it can be restored on a new phone. The developer cannot read these backups.",
            zh: "安卓：数据存储在设备本地数据库中。若你在系统设置里开启了 Google 备份，安卓会把 App 数据加密备份到你自己的 Google 账号，用于换机恢复。开发者无法读取这些备份。",
          },
        ],
      },
      {
        heading: { en: "M Budget account, cloud backup & shared ledgers (optional)", zh: "M Budget 账号、云端备份与共享账本（可选）" },
        body: [
          {
            en: "You can use M Budget without an account. If you sign in, your email address, your backups (records, settings, photos and voice notes) and your shared ledgers are stored on our servers in the European Union, hosted by Railway and Neon. We use them only to provide backup, restore and sharing. Data is encrypted in transit, and backups are stored encrypted; older backups are removed automatically as new ones are made. If you set a password, only a one-way hash of it is kept. If you choose to sign in with Apple or Google, they verify your identity and give us your email address. Verification emails are sent by Brevo. Our servers keep IP addresses for a short time, for security and troubleshooting. These providers process only the data needed to run the service, on our behalf.",
            zh: "不登录也能使用 M Budget。如果你登录，你的邮箱、备份（账目、设置、照片和语音备注）和共享账本会存放在我们位于欧盟的服务器上，由 Railway 和 Neon 托管。我们只用它们来提供备份、恢复和共享功能。数据传输全程加密，备份以加密形式存放；有新备份后，较早的备份会自动清理。如果你设置了密码，我们只保存无法还原的摘要。如果你选择用 Apple 或 Google 登录，由它们验证你的身份并把邮箱提供给我们。验证码邮件由 Brevo 发送。服务器会短暂记录 IP 地址，用于安全防护和排查故障。这些服务商只代我们处理提供服务所需的数据。",
          },
          {
            en: "Shared ledgers are visible only to the members you invite. We store the ledger's records and the display name and avatar you choose for it; photos and voice notes in shared ledgers are not uploaded. On iPhone / iPad you can also share a ledger through Apple iCloud; those ledgers are not stored on our servers. Shared ledgers created in earlier Android versions (0.1.6 and older) are stored by Supabase in London, United Kingdom, until that service is closed.",
            zh: "共享账本只有你邀请的成员能看到。我们会保存账本的记录，以及你在账本里设置的显示名和头像；共享账本里的照片和语音备注不会上传。在 iPhone / iPad 上，你也可以用 Apple iCloud 共享账本，这种账本不经过我们的服务器。安卓旧版本（0.1.6 及更早）创建的共享账本存放在 Supabase（英国伦敦），直到该服务关闭。",
          },
        ],
      },
      {
        heading: { en: "Delete your M Budget account", zh: "删除 M Budget 账号" },
        body: [
          {
            en: "In the app, open Settings → Account & Backup → Delete account (in Android 0.1.6 and older: Settings → My Shared Ledgers → Delete account). This deletes your account and email address, all cloud backups and every shared ledger you created, and removes you from ledgers owned by others. To delete a single backup instead, open Settings → Account & Backup. Our database host's recovery copies expire within 30 days. If you no longer have the app, email ayylchyql@gmail.com from the address you signed up with and we will delete your account within 30 days. Uninstalling the app alone does not delete your account.",
            zh: "在 App 里打开「设置 → 账号与备份 → 删除账号」（安卓 0.1.6 及更早版本：「设置 → 我的共享账本 → 删除账号」）。这会删除你的账号和邮箱、所有云端备份，以及你创建的所有共享账本，并把你移出别人的账本。只想删除某一份备份，请到「设置 → 账号与备份」。数据库服务商的恢复副本会在 30 天内过期。如果你已经没有这个 App，请用注册邮箱发信到 ayylchyql@gmail.com，我们会在 30 天内删除你的账号。只卸载 App 不会删除账号。",
          },
        ],
      },
      {
        heading: { en: "Third-party services", zh: "第三方服务" },
        body: [
          {
            en: "Exchange rates come from ExchangeRate-API (open.er-api.com) and market prices from Yahoo Finance; these requests contain only currency codes or ticker symbols, never personal data. On iPhone / iPad the App Store lookup service is used to show what's new in an update. On Android, in-app purchases are processed by Google Play Billing — we never see your payment details.",
            zh: "汇率来自 ExchangeRate-API（open.er-api.com），行情来自 Yahoo Finance，这些请求只包含货币代码或证券代码，不含任何个人数据。在 iPhone / iPad 上会调用 App Store 查询接口显示更新说明。在安卓上，应用内购买由 Google Play 结算处理，我们看不到你的付款信息。",
          },
        ],
      },
      {
        heading: { en: "On-device AI", zh: "设备端 AI" },
        body: [
          {
            en: "AI entry, receipt scanning and spending insights run on your device — Apple Intelligence on iPhone / iPad, Gemini Nano on supported Android phones. Your text and images are not uploaded. Speech is recognized on the device whenever possible; otherwise the system speech service (Apple or Google) converts your voice to text. On Android these features use Google ML Kit: models are downloaded from Google on first use, and Google may collect anonymous usage statistics (never your text, images or financial records).",
            zh: "AI 记账、小票识别与消费洞察都在设备本地运行 —— iPhone / iPad 上用 Apple 智能，支持的安卓手机上用 Gemini Nano。你的文字和图片不会上传。语音尽量在设备上识别；设备不支持时，由系统语音服务（Apple 或 Google）转成文字。安卓上这些功能使用 Google ML Kit：模型首次使用时从 Google 下载，Google 可能收集匿名使用统计（绝不包括你的文字、图片或账目）。",
          },
        ],
      },
      {
        heading: { en: "Permissions", zh: "权限说明" },
        body: [
          {
            en: "Camera and Photos — to attach a receipt image (on Android through the system photo picker, so the app only sees the photos you choose). Microphone and speech recognition — for voice notes and voice entries. Notifications — for budget alerts and reminders. Face ID / Touch ID, fingerprint or face unlock — to lock the app. Notification access (Android) — to log payments from the payment apps you select; notifications are read on your phone only and their content is never uploaded. All permissions are optional.",
            zh: "相机与相册 —— 给交易附加收据图片（安卓上通过系统照片选择器，App 只能看到你选中的照片）。麦克风与语音识别 —— 语音备注与语音记账。通知 —— 预算提醒与到期提醒。Face ID / Touch ID、指纹或面容解锁 —— 锁定 App。通知使用权（安卓）—— 从你选定的付款 App 的通知里记账；通知只在手机上读取，内容绝不上传。所有权限均为可选。",
          },
        ],
      },
      {
        heading: { en: "Data sharing & deletion", zh: "数据共享与删除" },
        body: [
          {
            en: "We never sell your data to, or trade it with, any third parties. Your data only leaves your device when you choose: through your own iCloud or Google backup, through backups to your M Budget account, or in a shared ledger, whose records are visible only to the members you invite. You can delete any record in the app at any time, or clear everything in Settings → Clear All Data. Uninstalling removes local data.",
            zh: "我们不会向任何第三方出售或交易你的数据。只有在你主动选择时数据才会离开设备：通过你自己的 iCloud 或 Google 备份、M Budget 账号的备份，或者放进共享账本 —— 只有你邀请的成员能看到。你可以随时在 App 内删除任意记录，或在「设置 → 清除所有数据」中全部清空。卸载会移除本地数据。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },
  relax: {
    updated: { en: "Last updated: July 4, 2026", zh: "最后更新：2026 年 7 月 4 日" },
    intro: {
      en: "M Alpha Relax is built to collect nothing. There is no account, no tracking, and no server that holds your data — you open it and it simply plays.",
      zh: "M Alpha Relax 天生零采集。没有账号、没有追踪，也没有存放你数据的服务器 —— 打开即用。",
    },
    sections: [
      {
        heading: { en: "Information we collect", zh: "我们收集的信息" },
        body: [
          {
            en: "None. M Alpha Relax has no account system and integrates no analytics, advertising, or tracking SDKs. It does not know who you are.",
            zh: "没有。M Alpha Relax 没有账号系统，也没有接入任何分析、广告或追踪 SDK。它不知道你是谁。",
          },
        ],
      },
      {
        heading: { en: "Your settings stay on device", zh: "你的设置留在设备上" },
        body: [
          {
            en: "Your preferences — chosen tones, mixer levels, timer and theme — are stored locally on your device. They never leave it.",
            zh: "你的偏好 —— 所选音调、混音比例、计时与主题 —— 都保存在你的设备本地，从不外传。",
          },
        ],
      },
      {
        heading: { en: "Audio", zh: "音频" },
        body: [
          {
            en: "All sound is generated or played on-device. The app plays audio only; it does not use the microphone and does not record anything.",
            zh: "所有声音都在设备本地生成或播放。App 只负责播放音频，不使用麦克风，也不录制任何内容。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },

  camera: {
    updated: { en: "Last updated: July 2026", zh: "最后更新：2026 年 7 月" },
    intro: {
      en: "M Double Camera records front and back at once, entirely on your device. The developer does not collect, upload, or sell any of your data, and the app has no servers of its own.",
      zh: "M Double Camera 在你的设备本地同时记录前后画面。开发者不收集、不上传、不出售你的任何数据，App 也没有自己的服务器。",
    },
    sections: [
      {
        heading: { en: "Information we collect", zh: "我们收集的信息" },
        body: [
          {
            en: "The developer collects no data. There are no analytics, advertising, or tracking SDKs. Your photos and videos are yours.",
            zh: "开发者不收集任何数据。没有接入任何分析、广告或追踪 SDK。你的照片和视频都属于你自己。",
          },
        ],
      },
      {
        heading: { en: "Permissions", zh: "权限说明" },
        body: [
          {
            en: "Camera — required to capture from the front and back lenses at the same time. Microphone — used to record audio while filming video. Photo Library — used only to save the photos and videos you create. Everything is processed on-device and nothing is uploaded.",
            zh: "相机 —— 用于同时调用前后镜头拍摄。麦克风 —— 录制视频时用于收录声音。相册 —— 仅用于保存你拍摄的照片和视频。全部在设备本地处理，不上传任何内容。",
          },
        ],
      },
      {
        heading: { en: "Where your captures go", zh: "你的拍摄内容去了哪里" },
        body: [
          {
            en: "The photos and videos you capture are saved to your own Photo Library. They are never sent to the developer or any third party.",
            zh: "你拍摄的照片和视频会保存到你自己的相册，绝不会发送给开发者或任何第三方。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },

  wallet: {
    updated: { en: "Last updated: December 22, 2026", zh: "最后更新：2026 年 12 月 22 日" },
    intro: {
      en: "M Card Wallet takes your privacy seriously. The developer does not collect, upload, or sell any of your data — it stays on your own devices and in your own cloud account (iCloud on Apple devices, your Google account on Android).",
      zh: "M Card Wallet 高度重视你的隐私。开发者不收集、不上传、不出售你的任何数据 —— 它只保存在你自己的设备和你自己的云账号里（苹果设备是 iCloud，安卓是你的 Google 账号）。",
    },
    sections: [
      {
        heading: { en: "Information we collect", zh: "我们收集的信息" },
        body: [
          {
            en: "The developer collects no data. The app has no servers of its own and no advertising or tracking SDKs. Everything you enter is stored on your devices and, if you use it, in your own cloud backup. On Android, the barcode scanner is Google ML Kit: images are processed on your device and are never uploaded, but ML Kit sends Google technical diagnostics (such as device model, app version, performance and error data) under Google's privacy policy.",
            zh: "开发者不收集任何数据。本 App 没有自己的服务器，也没有接入广告或追踪 SDK。你录入的内容只保存在你的设备上，以及你启用时你自己的云备份里。安卓版的扫码用的是 Google ML Kit：图像在本机处理、不会上传，但 ML Kit 会按 Google 隐私政策向 Google 发送技术诊断信息（如机型、App 版本、性能与错误数据）。",
          },
        ],
      },
      {
        heading: { en: "Storage & sync", zh: "数据存储与同步" },
        body: [
          {
            en: "The card information you add (brand, card number, member code, points, tier, expiry, tags, custom card art, bound locations) is stored in a local database. If signed in to iCloud, it syncs between your own devices via Apple's CloudKit private database and is not accessible to the developer. On Android there is no live sync: if Android backup is turned on, the system backs the data up to your Google account and restores it on a new phone; with a very large number of photos, the cloud backup leaves the photos out. You can also export a backup file yourself and choose where to keep it. If you use the Wear OS app, card names and codes are sent to your own paired watch through Google Play services.",
            zh: "你添加的卡片信息（品牌、卡号、会员码、积分、等级、到期日、标签、自定义卡面、绑定地点）保存在本地数据库中。若登录 iCloud，会通过 Apple 的 CloudKit 私有数据库在你自己的设备间同步，开发者无法访问。安卓版没有实时同步：如果开启了安卓系统备份，系统会把数据备份到你的 Google 账号，换手机时恢复；照片特别多时云端备份不含照片。你也可以自己导出备份文件并决定存放位置。使用 Wear OS 手表版时，卡名和会员码会通过 Google Play 服务发送到你自己配对的手表。",
          },
        ],
      },
      {
        heading: { en: "Permissions", zh: "权限说明" },
        body: [
          {
            en: "Camera — to scan a card's barcode or QR code. Photos — to pick an image to detect a code or set a card logo. Location — to bring the right card forward near a saved store; your position is not sent to the developer. Notifications — to deliver local arrival and expiry reminders. All are optional and can be turned off in Settings. Android background location: only if you turn on “arrival reminders”, the app uses your location even when it is closed or not in use, so that it can notify you when you reach a store you saved. This is done by Google Play services' geofencing on your device. When you search for a store address, the text you type (or the chosen coordinates) is sent to the system's geocoding service, provided by Google on most phones.",
            zh: "相机 —— 扫描卡片的条形码 / 二维码。相册 —— 选图识别条码或设置卡面 Logo。定位 —— 在你靠近已绑定的常用门店时把对应卡片推到前面；你的位置不会发给开发者。通知 —— 发送本地的到店和到期提醒。以上均为可选，可随时在系统设置中关闭。安卓版的后台定位：仅当你打开「到店提醒」时，即使 App 已关闭或未在使用，也会使用你的位置，以便在你到达已保存的门店时通知你；这由设备上的 Google Play 服务地理围栏完成。搜索门店地址时，你输入的文字（或所选坐标）会发给系统的地址解析服务（多数手机上由 Google 提供）。",
          },
        ],
      },
      {
        heading: { en: "Data sharing & deletion", zh: "数据共享与删除" },
        body: [
          {
            en: "We never receive or sell your data; the only third-party processing is by the Apple or Google system services described above. You can delete any card at any time (deletions sync to your iCloud). Uninstalling removes local data; synced data can be cleared in system Settings → your name → iCloud, and Android backups in your Google account's backup settings.",
            zh: "我们从不接收或出售你的数据；涉及第三方的只有上面说明的苹果或 Google 系统服务。你可以随时删除任意卡片（删除会同步到你的 iCloud）。卸载会移除本地数据；同步数据可在系统「设置 → 你的姓名 → iCloud」中清除，安卓备份可在 Google 账号的备份设置中清除。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },

  emoji: {
    updated: { en: "Last updated: November 28, 2026", zh: "最后更新：2026 年 11 月 28 日" },
    intro: {
      en: "M Emoji runs entirely on your device. It has no network features at all — the developer collects nothing, uploads nothing, and sells nothing, because there is nowhere for your data to go.",
      zh: "M Emoji 完全在你的设备上运行，没有任何联网功能 —— 开发者不收集、不上传、不出售任何数据，因为你的数据根本没有地方可去。",
    },
    sections: [
      {
        heading: { en: "Information we collect", zh: "我们收集的信息" },
        body: [
          {
            en: "None. M Emoji has no analytics, advertising, or tracking SDKs, no account, and no server of its own. It never asks who you are.",
            zh: "没有。M Emoji 没有接入任何分析、广告或追踪 SDK，没有账号，也没有自己的服务器。它从不问你是谁。",
          },
        ],
      },
      {
        heading: { en: "Where your work is stored", zh: "作品存在哪里" },
        body: [
          {
            en: "Everything you make — the editable document and the finished sticker image — is written to storage on your own device, inside a container shared with the app's iMessage extension so the sticker panel can read it. Nothing is synced to iCloud or anywhere else. Deleting the app deletes all of it.",
            zh: "你做的一切 —— 可再编辑的作品文件和成品贴纸图 —— 都写在你自己设备的存储里，放在一个与本 App 的 iMessage 扩展共享的容器中，好让贴纸面板读得到。不同步到 iCloud，也不同步到别处。删掉 App 就一并删除。",
          },
        ],
      },
      {
        heading: { en: "The iMessage sticker panel", zh: "iMessage 贴纸面板" },
        body: [
          {
            en: "The bundled iMessage extension only reads the stickers already saved on this device and hands the one you tap to Messages. Sending is done by Apple's Messages app; the extension has no network access and sees nothing about your conversations.",
            zh: "随附的 iMessage 扩展只读取这台设备上已保存的贴纸，把你点选的那一张交给「信息」。发送由 Apple 的信息 App 完成；扩展不联网，也看不到你的任何对话内容。",
          },
        ],
      },
      {
        heading: { en: "Permissions", zh: "权限说明" },
        body: [
          {
            en: "M Emoji asks for one permission: add-only access to your photo library, used the moment you tap “Save to Photos” so the sticker can be written there. It cannot read, browse, or delete your existing photos. There is no camera, contacts, microphone, or location access.",
            zh: "M Emoji 只申请一个权限：相册的写入权限，仅在你点「存到相册」那一刻用来把贴纸写进去。它无法读取、浏览或删除你已有的照片。不使用相机、通讯录、麦克风与定位。",
          },
        ],
      },
      {
        heading: { en: "Purchases", zh: "购买" },
        body: [
          {
            en: "M Emoji is a paid download from the App Store: you pay once and every part and feature is unlocked. There are no in-app purchases. Apple handles the payment; the developer never sees your payment details or your Apple Account.",
            zh: "M Emoji 在 App Store 付费下载，一次买断，所有部件和功能全部解锁，App 内没有任何购买。付款由 Apple 处理，开发者看不到你的支付信息，也看不到你的 Apple 账户。",
          },
        ],
      },
      {
        heading: { en: "Artwork & third parties", zh: "素材与第三方" },
        body: [
          {
            en: "The parts are drawn by the developer. The emoji you can remix come from Microsoft's open-source Fluent Emoji set (MIT licence), bundled inside the app — they are not downloaded, and using them contacts no one. There are no other third-party components.",
            zh: "拼装部件由开发者绘制。可供改造的 emoji 底图来自微软开源的 Fluent Emoji（MIT 许可），已随 App 一起打包 —— 不需要下载，使用它们也不会联系任何人。除此之外没有其它第三方组件。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },
  roboss: {
    updated: { en: "Last updated: November 30, 2026", zh: "最后更新：2026 年 11 月 30 日" },
    intro: {
      en: "Roboss AI is a voice assistant. To answer you it uses Claude, an AI model made by Anthropic. This page explains what is sent where, what stays on your iPhone, and how to delete it.",
      zh: "Roboss AI 是一个语音助手，它用 Anthropic 公司的 AI 模型 Claude 来回答你。本页说明哪些数据发往哪里、哪些留在你的 iPhone 上，以及如何删除。",
    },
    sections: [
      {
        heading: { en: "Before anything is sent", zh: "发送之前" },
        body: [
          {
            en: "The first time you use Roboss it explains what is shared with Claude and asks for your permission (the box is not ticked for you). Without it, Roboss only does what needs no AI. You can withdraw the permission at any time in Settings → Privacy.",
            zh: "第一次使用时，Roboss 会说明哪些内容会发给 Claude，并征求你的同意（选框默认不勾）。不同意的话，Roboss 只做不需要 AI 的事。你可以随时在「设置 → 隐私」里撤回同意。",
          },
        ],
      },
      {
        heading: { en: "What is sent to the AI", zh: "发给 AI 的内容" },
        body: [
          {
            en: "When you ask something: the words you said or typed, the photos you choose to show it, the recent part of your conversation, your name, what you told Roboss about yourself (such as home and work) and what it remembers about you, and what Roboss reads on your iPhone to answer that question — for example your calendar events, reminders, alarms, the town you are in, the music playing, or the mail you ask about. It travels through the Roboss server to Anthropic (USA) and back. The server checks your subscription and counts usage; it does not keep the content.",
            zh: "你提问时，会发送：你说的或打的话、你选择给它看的照片、最近的一段对话、你的名字、你告诉 Roboss 的个人信息（比如家和公司地址）和它记住的关于你的事，以及 Roboss 为回答这个问题在手机上读到的内容——比如日程、提醒、闹钟、你所在的城市、正在播放的音乐，或你问到的邮件。这些经 Roboss 服务器转发给 Anthropic（美国）再返回。服务器只核对订阅、统计用量，不保存内容。",
          },
          {
            en: "Anthropic does not use this data to train its models. It may keep it for a limited time to detect misuse, as described in Anthropic's privacy policy, then deletes it. Transfers to the USA rely on the European Commission's Standard Contractual Clauses.",
            zh: "Anthropic 不会用这些数据训练模型。按 Anthropic 隐私政策，它可能为防滥用保留一段有限的时间，之后删除。向美国的传输以欧盟委员会标准合同条款为依据。",
          },
        ],
      },
      {
        heading: { en: "What stays on your iPhone", zh: "留在 iPhone 上的" },
        body: [
          {
            en: "Your conversation, what Roboss remembers about you, your name, home and work, photos you showed it (kept for a week), translations, the mail list, settings and a diagnostic log are stored only on your iPhone (the parts a question needs are sent with it, as described above). Speech is recognised on the device; Roboss's voice is made on the device. If you connect a mailbox, its app password or sign-in token is kept in the iPhone's Keychain and only used to read and send your mail directly with your mail provider.",
            zh: "你的对话、Roboss 记住的关于你的事、名字、家和公司地址、给它看过的照片（保留一周）、翻译、邮件列表、设置和诊断日志都只存在你的 iPhone 上（回答某个问题需要的部分会随问题发出，见上文）。语音在手机上识别，Roboss 的声音也在手机上合成。如果你连接了邮箱，它的应用专用密码或登录凭证存在 iPhone 钥匙串里，只用来直接和你的邮件服务商收发邮件。",
          },
        ],
      },
      {
        heading: { en: "Your account", zh: "你的账号" },
        body: [
          {
            en: "You sign in with Apple. We receive an identifier for the app and, only if you choose to share it, an email address. We store that identifier, your subscription status (from Apple) and how many requests you made, to apply your plan. Payments are handled entirely by Apple; we never see your payment details.",
            zh: "使用「通过 Apple 登录」。我们收到一个本 App 专用的标识，只有你选择分享时才会收到邮箱。我们保存这个标识、你的订阅状态（来自 Apple）和请求次数，用于执行你的套餐。付款全部由 Apple 处理，我们看不到你的支付信息。",
          },
        ],
      },
      {
        heading: { en: "Other services Roboss uses", zh: "Roboss 用到的其他服务" },
        body: [
          {
            en: "Apple: weather (WeatherKit), maps, places and routes (MapKit), song recognition (ShazamKit) and, when on-device recognition is unavailable, Apple's speech recognition. Your mail provider (for example Google, Microsoft or Apple iCloud): only if you connect a mailbox, to read and send your own mail; a Microsoft mailbox (Outlook, Hotmail, Live) is signed in on Microsoft's own page. OpenFreeMap: the building outlines of the 3D city during navigation (requests reveal the area being shown). Roboss has no advertising and no analytics or tracking SDKs.",
            zh: "Apple：天气（WeatherKit）、地图、地点和路线（MapKit）、听歌识曲（ShazamKit），以及手机本地识别不可用时 Apple 的语音识别。你的邮件服务商（比如 Google、Microsoft 或 Apple iCloud）：只有你连接邮箱时，用来读取和发送你自己的邮件；微软邮箱（Outlook、Hotmail、Live）在微软自己的页面上登录。OpenFreeMap：导航时 3D 城市的楼宇轮廓（请求会透露显示的区域）。Roboss 没有广告，也没有任何分析或追踪 SDK。",
          },
        ],
      },
      {
        heading: { en: "Permissions", zh: "权限说明" },
        body: [
          {
            en: "Microphone and speech recognition — to hear you while Roboss is open. Location — for local weather, places and navigation. Calendars and Reminders — to read and, after you confirm, change them. Apple Music, Camera, Photos and Notifications — only when you use those features. Every permission is optional.",
            zh: "麦克风和语音识别——Roboss 打开时听你说话。定位——本地天气、地点和导航。日历和提醒事项——读取，并在你确认后修改。Apple Music、相机、相册和通知——只在你用到这些功能时。所有权限都可以不开。",
          },
        ],
      },
      {
        heading: { en: "Deleting your data", zh: "删除你的数据" },
        body: [
          {
            en: "In the app, Settings → Privacy → Delete all my data erases the conversation, memories, profile, photos, translations, mail cache and log on your iPhone, and deletes your account and usage records from the Roboss server. Deleting the app removes everything stored on the iPhone. You can also email us to delete your account.",
            zh: "在 App 里「设置 → 隐私 → 删除我的全部数据」会清除 iPhone 上的对话、记忆、个人资料、照片、翻译、邮件缓存和日志，并从 Roboss 服务器删除你的账号和用量记录。删除 App 会清除手机上的全部数据。也可以发邮件让我们删除账号。",
          },
          {
            en: "If you are in the EU you have the right to access, correct, delete and port your data and to object to its processing; you can also complain to your data protection authority.",
            zh: "如果你在欧盟，你有权访问、更正、删除和导出你的数据，并可反对处理；也可以向数据保护机构投诉。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },
  board: {
    updated: { en: "Last updated: December 5, 2026", zh: "最后更新：2026 年 12 月 5 日" },
    intro: {
      en: "M Board is a keyboard for iPhone that can translate what you type. With AI translation off, everything you type stays on your iPhone. Only when you turn AI translation on is the text you want translated sent out — to be translated and then discarded. M Board has no accounts, no ads and no tracking.",
      zh: "M Board 是一款能翻译你所打文字的 iPhone 键盘。不开 AI 翻译时，你打的一切都只留在你的 iPhone 上。只有你打开 AI 翻译时，你要翻译的文字才会发出去，译完即丢。M Board 没有账号，没有广告，也不做跟踪。",
    },
    sections: [
      {
        heading: { en: "What stays on your iPhone", zh: "只留在你 iPhone 上的" },
        body: [
          {
            en: "Normal typing — keys, pinyin, candidates and the text you enter — is handled entirely on the device. M Board does not record or upload it.",
            zh: "普通打字——按键、拼音、候选词和上屏的文字——完全在本机处理，M Board 不记录、不上传。",
          },
          {
            en: "Words you pick are remembered in an on-device user dictionary so they come first next time. Your settings and recently used emoji are stored on the device too. None of this leaves your iPhone, and all of it is erased if you delete the app.",
            zh: "你选过的词会记在本机的用户词库里，下次排在前面；你的设置和最近用过的表情也存在本机。这些都不会离开你的 iPhone，删除 App 即全部清除。",
          },
        ],
      },
      {
        heading: { en: "What is sent when AI translation is on", zh: "打开 AI 翻译时发送的内容" },
        body: [
          {
            en: "Only this: the text you type into the translation draft while AI is on, and text you explicitly tap to translate — text already in the field you are typing in, or text on your clipboard. Nothing else is sent, and nothing is sent while AI translation is off.",
            zh: "只有这些：AI 开着时你在翻译草稿里打的文字，以及你主动点按要翻译的文字——输入框里已有的文字或剪贴板里的文字。别的都不会发送；AI 翻译关闭时什么都不发。",
          },
          {
            en: "The clipboard is read only when you tap the clipboard button on the translation card, and iOS asks for your permission first.",
            zh: "只有你点翻译卡片上的剪贴板按钮时才会读取剪贴板，并且 iOS 会先征求你的同意。",
          },
          {
            en: "The text goes to the M Board translation server (hosted by Vercel, possibly in the USA), which passes it to Claude, an AI model made by Anthropic (USA), and returns the translation. Under Anthropic's commercial terms, this content is not used to train its models.",
            zh: "这些文字先到 M Board 的翻译服务器（由 Vercel 托管，可能位于美国），再转给 Anthropic 公司（美国）的 AI 模型 Claude 完成翻译后返回。按 Anthropic 的商业服务条款，这些内容不会被用于训练其模型。",
          },
        ],
      },
      {
        heading: { en: "What the server keeps", zh: "服务器保存什么" },
        body: [
          {
            en: "The server does not store the text you send or its translation. It keeps: a random identifier for your device (see below); how many characters that device has used today, for the daily free allowance; and daily totals of requests and AI usage, with no content and no link to any device. To count a sentence translated in several steps while you type as a single sentence, it briefly keeps the length and an irreversible digest of the previous text from your device; this is deleted after two minutes. These counters are stored with Upstash (possibly in the USA).",
            zh: "服务器不保存你发送的文字和译文。它只保存：你设备的一个随机编号（见下）；这台设备当天用了多少字，用于每日免费额度；以及每天的请求总数和 AI 用量，不含内容、也不关联任何设备。为了把你边打边译时的几次请求算作一句，服务器会临时保存你设备上一次文字的长度和一个不可还原的摘要，两分钟后删除。这些计数存放在 Upstash（可能位于美国）。",
          },
        ],
      },
      {
        heading: { en: "Device verification", zh: "设备验证" },
        body: [
          {
            en: "To prevent abuse of the translation service, the first time you open M Board it uses Apple's App Attest to prove that it is the genuine app running on a real Apple device, and receives a random identifier that belongs only to that device. The identifier contains no name, Apple ID, phone number, advertising identifier or other personal information, and is not shared with anyone.",
            zh: "为了防止翻译服务被滥用，你第一次打开 M Board 时，它会通过苹果的 App Attest 证明自己是运行在真实苹果设备上的正版 App，并获得一个只属于这台设备的随机编号。这个编号不包含姓名、Apple ID、手机号、广告标识符或任何其他个人信息，也不会与任何人共享。",
          },
        ],
      },
      {
        heading: { en: "Full Access", zh: "完全访问" },
        body: [
          {
            en: "iOS lets a keyboard use the network only when you turn on \u201cAllow Full Access\u201d. M Board uses the network for one purpose: sending the text you want translated and receiving the translation. Without Full Access you can still type normally; AI translation is simply unavailable.",
            zh: "iOS 规定键盘只有在你打开「允许完全访问」后才能联网。M Board 联网只为一件事：发送你要翻译的文字、接收译文。不开完全访问也能正常打字，只是不能使用 AI 翻译。",
          },
        ],
      },
      {
        heading: { en: "Your rights", zh: "你的权利" },
        body: [
          {
            en: "Deleting the app erases everything stored on your iPhone. The server holds no content and no personal information, only the counters described above, which expire on their own. If you are in the EU you have the right to access, correct, delete and port your data and to object to its processing; you can also complain to your data protection authority. To ask us anything about your data, email us.",
            zh: "删除 App 会清除存放在你 iPhone 上的一切。服务器不保存任何内容和个人信息，只有上面说的计数，会自行过期。如果你在欧盟，你有权访问、更正、删除和导出你的数据，并可反对处理；也可以向数据保护机构投诉。有关你数据的任何问题，请发邮件给我们。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },
  lastcard: {
    updated: { en: "Last updated: December 8, 2026", zh: "最后更新：2026 年 12 月 8 日" },
    intro: {
      en: "Last Card is a free card game for iPhone that you can play alone against the computer or online with friends. It has no accounts, no ads, no in-app purchases and no tracking. Practice games stay entirely on your iPhone; only what is needed to run an online room with your friends is sent to our game server.",
      zh: "Last Card（唯一翻色卡牌）是一款免费的 iPhone 卡牌游戏，可以单机和电脑对手练习，也可以和朋友联网对战。它没有账号、没有广告、没有内购，也不做跟踪。单机练习完全在你的 iPhone 上进行；只有和朋友联网开房所必需的信息才会发送到我们的游戏服务器。",
    },
    sections: [
      {
        heading: { en: "What stays on your iPhone", zh: "只留在你 iPhone 上的" },
        body: [
          {
            en: "Practice games, your game statistics, daily rewards, card backs, sound and haptics settings, and the nickname and animal avatar you choose are stored only on your device. Deleting the app erases all of it.",
            zh: "单机练习、你的对局战绩、每日奖励、卡背、音效与触感设置，以及你选的昵称和动物头像，都只保存在你的设备上。删除 App 即全部清除。",
          },
        ],
      },
      {
        heading: { en: "What is sent when you play online", zh: "联网对战时发送的内容" },
        body: [
          {
            en: "When you create or join a friend room, the app sends: the nickname and animal avatar you chose; a random guest ID the app generates for you (not linked to your name, Apple ID, phone number, email or advertising identifier); the room code; and your moves and the emoji reactions you send during the game. Other players in the same room see your nickname, avatar, moves and reactions.",
            zh: "当你创建或加入朋友房时，App 会发送：你选的昵称和动物头像；App 为你随机生成的游客编号（不关联你的姓名、Apple ID、手机号、邮箱或广告标识符）；房间码；以及你在对局中的出牌和发送的表情。同一房间里的其他玩家能看到你的昵称、头像、出牌和表情。",
          },
          {
            en: "There is no chat. Nicknames should be friendly; do not use your real full name or other personal information as a nickname.",
            zh: "游戏没有文字聊天。昵称请保持友好，不要用真实全名或其他个人信息作为昵称。",
          },
        ],
      },
      {
        heading: { en: "Where it is stored and for how long", zh: "保存在哪里、保存多久" },
        body: [
          {
            en: "Online rooms run on our game server, hosted by Railway (possibly in the USA). A room and its game are kept so a match can continue after a brief disconnect or a server restart, and are deleted automatically after 2 hours without anyone connected. A guest ID with its nickname and avatar is deleted after 30 days in which it is not used. We do not use the data for advertising, do not sell it, and do not share it with anyone.",
            zh: "联网房间运行在我们的游戏服务器上，由 Railway 托管（可能位于美国）。房间和对局会被保存，以便短暂断线或服务器重启后能继续打；房间连续 2 小时无人连接后自动删除。游客编号及其昵称、头像在 30 天未使用后自动删除。我们不把这些数据用于广告，不出售，也不与任何人共享。",
          },
        ],
      },
      {
        heading: { en: "Invite links", zh: "邀请链接" },
        body: [
          {
            en: "An invite link only contains the room code. Opening it on a device without the app shows a web page with that code; the page sets no cookies and runs no analytics.",
            zh: "邀请链接里只有房间码。在没有安装 App 的设备上打开，会看到一个显示房间码的网页；该网页不设置 Cookie，也不做任何统计。",
          },
        ],
      },
      {
        heading: { en: "Your rights", zh: "你的权利" },
        body: [
          {
            en: "Deleting the app erases everything stored on your iPhone; data on the server expires on its own as described above. If you are in the EU you have the right to access, correct, delete and port your data and to object to its processing; you can also complain to your data protection authority. To have your guest ID deleted sooner, or to ask anything about your data, email us.",
            zh: "删除 App 会清除存放在你 iPhone 上的一切；服务器上的数据会按上面说的时间自行过期。如果你在欧盟，你有权访问、更正、删除和导出你的数据，并可反对处理；也可以向数据保护机构投诉。如需提前删除你的游客编号，或有关你数据的任何问题，请发邮件给我们。",
          },
        ],
      },
      childrenSection,
      changesSection,
      contactSection,
    ],
  },
  mathblocks: {
    updated: { en: "Last updated: December 8, 2026", zh: "最后更新：2026 年 12 月 8 日" },
    intro: {
      en: "M Math Blocks (积木算术) is a math manipulatives app for children on iPhone and iPad. It collects no data at all: no accounts, no network requests, no ads, no in-app purchases, no tracking and no third-party analytics.",
      zh: "积木算术（M Math Blocks）是一款给孩子用的 iPhone / iPad 算术教具 App。它不收集任何数据：没有账号、没有网络请求、没有广告、没有内购、不做跟踪，也没有任何第三方统计。",
    },
    sections: [
      {
        heading: { en: "What stays on the device", zh: "只留在设备上的" },
        body: [
          {
            en: "To remember which stage your child has reached and how much support they need, the app stores learning progress and a log of actions (for example how many seconds a step took) on the device. This is used only to show parents, in the \u201cFor grown-ups\u201d panel, which step their child hesitates on. It never leaves the device and is erased when the app is deleted.",
            zh: "为了记住孩子学到哪一关、需要多少积木支撑，App 会在设备上保存学习进度和操作记录（例如每一步用了几秒）。这些记录只用于在「给大人看」面板里告诉家长孩子卡在哪一步，从不离开这台设备，删除 App 即全部清除。",
          },
        ],
      },
      {
        heading: { en: "Children's privacy", zh: "儿童隐私" },
        body: [
          {
            en: "The app is designed for children and follows the App Store Kids Category rules. No personal information is collected from anyone, including children. There are no ads and nothing to buy. Rating the app, sending feedback by email, this privacy policy and links to our other apps are only reachable from the parents' panel, behind a parental gate.",
            zh: "本 App 面向儿童设计，遵守 App Store 儿童类别的要求。不向任何人（包括儿童）收集个人信息。没有广告，也没有可购买的东西。给 App 评分、发反馈邮件、本隐私政策以及我们其它 App 的链接，都只能从家长面板进入，并且要先通过家长验证。",
          },
        ],
      },
      changesSection,
      contactSection,
    ],
  },
  aozora: {
    updated: { en: "Last updated: December 24, 2026", zh: "最后更新：2026 年 12 月 24 日" },
    intro: {
      en: "Aozora Town (青空小镇) is a collection of brain games for iPhone and iPad. We do not collect any data from it: no accounts of ours, no servers of ours, no ads, no in-app purchases, no tracking and no third-party analytics. The games work offline.",
      zh: "青空小镇（Aozora Town）是一款 iPhone / iPad 益智小游戏合集。我们不从中收集任何数据：没有我们自己的账号和服务器，没有广告、没有内购、不做跟踪，也没有任何第三方统计。游戏不联网也能玩。",
    },
    sections: [
      {
        heading: { en: "What stays on the device", zh: "只留在设备上的" },
        body: [
          {
            en: "Your scores, levels, postcards, daily challenge history and settings (sound, haptics, language, reminder time) are saved on the device. We cannot see them. They are erased when you delete the app; a copy may be included in your own iCloud or computer backup of the device, which is handled by Apple.",
            zh: "你的分数、等级、明信片、今日挑战记录和设置（声音、触感、语言、提醒时间）都保存在设备上，我们看不到。删除 App 即清除；如果你开启了设备的 iCloud 或电脑备份，备份里可能会包含一份，由苹果处理。",
          },
        ],
      },
      {
        heading: { en: "Game Center (optional)", zh: "Game Center（可选）" },
        body: [
          {
            en: "If you open the leaderboards in Settings, Apple asks you to sign in to Game Center. After that, your new best scores are sent to Apple and shown on the leaderboards with your Game Center nickname. This is governed by Apple's privacy policy; we do not store this information. If you never open the leaderboards, no scores are sent.",
            zh: "只有当你在设置里打开排行榜时，才会由苹果请你登录 Game Center。登录之后，你的新纪录会提交给苹果，并以你的 Game Center 昵称显示在排行榜上，适用苹果的隐私政策，我们不另外保存。从不打开排行榜，就不会提交任何成绩。",
          },
        ],
      },
      {
        heading: { en: "Reminders, sharing and email", zh: "提醒、分享与邮件" },
        body: [
          {
            en: "The daily reminder is off by default and is scheduled on the device itself, without any server. Sharing a result opens the system share sheet, and only you choose where it goes. If you email us feedback, the draft includes the app version, iOS version, device model and language so we can help; you can delete them before sending, and we use your email only to reply.",
            zh: "每日提醒默认关闭，由设备自己安排，不经过任何服务器。分享成绩会打开系统的分享面板，发给谁由你决定。给我们写反馈邮件时，草稿里会带上 App 版本、iOS 版本、机型和语言，方便我们排查，发送前可以删掉；你的邮箱只用来回复你。",
          },
        ],
      },
      {
        heading: { en: "Children's privacy", zh: "儿童隐私" },
        body: [
          {
            en: "The games are suitable for all ages. We do not knowingly collect personal information from anyone, including children.",
            zh: "游戏适合所有年龄。我们不会向任何人（包括儿童）收集个人信息。",
          },
        ],
      },
      changesSection,
      contactSection,
    ],
  },
};

/**
 * 还没在网站上公开展示、但已经需要隐私政策网址（App Store 提审要求）的 App。
 * 只有隐私页可访问；首页、导航、Hero、站点地图都看不到它们。上架后移进 data/apps.ts 即可。
 */
export const unlistedApps: Record<string, { name: string; accent: string }> = {
  board: { name: "M Board", accent: "#2F6FFF" },
  lastcard: { name: "Last Card", accent: "#FF7B80" },
  mathblocks: { name: "积木算术 M Math Blocks", accent: "#235C77" },
  aozora: { name: "Aozora Town 青空小镇", accent: "#C9503C" },
};

export function getPrivacy(id: string): PrivacyDoc | undefined {
  return privacy[id];
}
