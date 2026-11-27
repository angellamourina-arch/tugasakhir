"use client";

import { useState, type FormEvent } from "react";

type Transaction = {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "in" | "out";
};

const menuItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "transfer", icon: "⇄", label: "Transfer" },
  { id: "transactions", icon: "◷", label: "Mutasi Rekening" },
  { id: "profile", icon: "♙", label: "Profil Saya" },
];

const initialTransactions: Transaction[] = [
  {
    id: 1,
    name: "Gaji Bulanan",
    category: "Pemasukan",
    date: "13 November 2026",
    amount: 5000000,
    type: "in",
  },
  {
    id: 2,
    name: "Tokopedia",
    category: "Belanja",
    date: "12 November 2026",
    amount: 250000,
    type: "out",
  },
  {
    id: 3,
    name: "Transfer Masuk",
    category: "Transfer",
    date: "11 November 2026",
    amount: 1500000,
    type: "in",
  },
  {
    id: 4,
    name: "Pembayaran Internet",
    category: "Tagihan",
    date: "10 November 2026",
    amount: 350000,
    type: "out",
  },
];

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [balance, setBalance] = useState(12500000);
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const [recipient, setRecipient] = useState("");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const rupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  const income = transactions
    .filter((item) => item.type === "in")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "out")
    .reduce((sum, item) => sum + item.amount, 0);

  const transfer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const value = Number(amount);

    if (!recipient.trim() || !/^\d+$/.test(account)) {
      setMessage("Periksa kembali nama dan nomor rekening.");
      return;
    }

    if (!Number.isSafeInteger(value) || value <= 0) {
      setMessage("Nominal transfer tidak valid.");
      return;
    }

    if (value > balance) {
      setMessage("Saldo tidak mencukupi.");
      return;
    }

    setBalance((old) => old - value);

    setTransactions((old) => [
      {
        id: Date.now(),
        name: `Transfer ke ${recipient}`,
        category: "Transfer",
        date: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        amount: value,
        type: "out",
      },
      ...old,
    ]);

    setRecipient("");
    setAccount("");
    setAmount("");
    setMessage("Transfer simulasi berhasil dilakukan!");
  };

  const currentTitle =
    menuItems.find((item) => item.id === activePage)?.label;

  return (
    <div className="min-h-screen bg-[#f4f7fc] text-slate-800">

      {/* MOBILE HEADER */}
      <header className="lg:hidden flex justify-between items-center bg-white p-5 border-b">
        <h1 className="text-2xl font-black text-blue-700">
          BankFlow<span className="text-sky-400">.</span>
        </h1>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      <div className="flex">

        {/* SIDEBAR */}
        <aside
          className={`fixed lg:sticky top-0 z-30 h-screen w-64 bg-white border-r border-slate-100 p-6 flex flex-col ${
            menuOpen ? "flex" : "hidden"
          } lg:flex`}
        >
          <h1 className="text-2xl font-black text-blue-700 mb-12">
            BankFlow<span className="text-sky-400">.</span>
          </h1>

          <p className="text-xs text-slate-400 font-bold tracking-widest mb-5">
            MENU UTAMA
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setMenuOpen(false);
                  setMessage("");
                }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition ${
                  activePage === item.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-semibold">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-auto bg-blue-50 p-5 rounded-2xl">
            <div className="text-2xl mb-3">🔒</div>
            <p className="font-bold text-blue-800 text-sm">
              Banking Aman
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Prototipe pembelajaran BankFlow.
            </p>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">

          {/* TOPBAR */}
          <div className="flex justify-between items-center mb-9">
            <div>
              <p className="text-xs text-slate-400">
                BankFlow / {currentTitle}
              </p>
              <h2 className="text-2xl font-bold mt-2">
                {currentTitle}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button className="w-11 h-11 bg-white border rounded-xl">
                🔔
              </button>

              <div className="hidden sm:block text-right">
                <p className="font-bold text-sm">
                  Ale
                </p>
                <p className="text-xs text-slate-400">
                  Personal Account
                </p>
              </div>

              <div className="w-11 h-11 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                AP
              </div>
            </div>
          </div>

          {/* DASHBOARD */}
          {activePage === "dashboard" && (
            <>
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

                {/* BALANCE CARD */}
                <div className="xl:col-span-2 bg-gradient-to-br from-[#102f78] via-blue-700 to-blue-500 rounded-3xl p-7 md:p-9 text-white shadow-xl shadow-blue-200 relative overflow-hidden">

                  <div className="absolute -right-12 -top-16 w-64 h-64 rounded-full border-[35px] border-white/10" />
                  <div className="absolute right-20 bottom-[-100px] w-64 h-64 rounded-full border-[35px] border-white/10" />

                  <div className="relative z-10">
                    <div className="flex justify-between items-center">
                      <p className="text-blue-100 text-sm">
                        Total Saldo Rekening
                      </p>
                      <button
                        onClick={() => setShowBalance(!showBalance)}
                        className="text-sm bg-white/15 px-3 py-2 rounded-lg"
                      >
                        {showBalance ? "◉ Sembunyikan" : "◎ Tampilkan"}
                      </button>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mt-5">
                      {showBalance ? rupiah(balance) : "••••••••"}
                    </h2>

                    <p className="text-blue-100 text-xs mt-3">
                      Saldo tersedia
                    </p>

                    <div className="flex justify-between items-end mt-12">
                      <div>
                        <p className="text-xs text-blue-200">
                          NOMOR REKENING
                        </p>
                        <p className="tracking-[3px] font-semibold mt-2">
                          1234 5678 9012
                        </p>
                        <p className="text-sm mt-3 font-medium">
                          Ale
                        </p>
                      </div>

                      <div className="text-4xl">💳</div>
                    </div>
                  </div>
                </div>

                {/* WELCOME */}
                <div className="bg-white rounded-3xl p-7 border border-slate-100 flex flex-col justify-between">
                  <div>
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl">
                      👋
                    </div>

                    <p className="text-slate-400 text-sm mt-6">
                      Selamat datang kembali,
                    </p>

                    <h2 className="text-2xl font-bold mt-1">
                      Ale!
                    </h2>

                    <p className="text-slate-500 text-sm mt-3 leading-6">
                      Kelola keuanganmu dengan mudah melalui BankFlow Digital Banking.
                    </p>
                  </div>

                  <button
                    onClick={() => setActivePage("transfer")}
                    className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-4 font-semibold transition"
                  >
                    Mulai Transfer →
                  </button>
                </div>
              </div>

              {/* STATISTICS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-9">

                <StatCard
                  icon="↙"
                  label="Total Pemasukan"
                  value={rupiah(income)}
                  color="green"
                  note="Dari transaksi tercatat"
                />

                <StatCard
                  icon="↗"
                  label="Total Pengeluaran"
                  value={rupiah(expense)}
                  color="red"
                  note="Dari transaksi tercatat"
                />

                <StatCard
                  icon="⇄"
                  label="Total Transaksi"
                  value={`${transactions.length} Transaksi`}
                  color="blue"
                  note="Seluruh transaksi simulasi"
                />
              </div>

              {/* QUICK MENU */}
              <div className="mb-9">
                <h3 className="font-bold text-lg mb-5">
                  Layanan Perbankan
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: "💸", label: "Transfer", page: "transfer" },
                    { icon: "📋", label: "Mutasi", page: "transactions" },
                    { icon: "💳", label: "Pembayaran", page: "transactions" },
                    { icon: "👤", label: "Profil", page: "profile" },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setActivePage(item.page)}
                      className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-blue-300 hover:shadow-lg transition text-left"
                    >
                      <div className="text-3xl mb-4">
                        {item.icon}
                      </div>
                      <p className="font-bold text-sm">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Buka layanan →
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <TransactionList
                transactions={transactions.slice(0, 4)}
                rupiah={rupiah}
                onSeeAll={() => setActivePage("transactions")}
              />
            </>
          )}

          {/* TRANSFER */}
          {activePage === "transfer" && (
            <div className="max-w-2xl bg-white border border-slate-100 rounded-3xl p-7 md:p-9 shadow-sm">

              <div className="bg-blue-50 rounded-2xl p-5 mb-8">
                <p className="text-sm text-slate-500">
                  Saldo tersedia
                </p>
                <h2 className="text-2xl font-bold text-blue-700 mt-2">
                  {rupiah(balance)}
                </h2>
              </div>

              <h3 className="text-xl font-bold mb-2">
                Transfer Dana
              </h3>
              <p className="text-sm text-slate-400 mb-7">
                Masukkan informasi rekening tujuan.
              </p>

              <form onSubmit={transfer} className="space-y-5">
                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Nama Penerima
                  </label>
                  <input
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Nama lengkap penerima"
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Nomor Rekening
                  </label>
                  <input
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    placeholder="Masukkan nomor rekening"
                    inputMode="numeric"
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Nominal Transfer
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Contoh: 100000"
                    className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-blue-500"
                  />
                </div>

                {message && (
                  <p className="bg-blue-50 text-blue-700 rounded-xl p-4 text-sm">
                    {message}
                  </p>
                )}

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-4 font-bold">
                  Konfirmasi Transfer
                </button>
              </form>
            </div>
          )}

          {/* TRANSACTIONS */}
          {activePage === "transactions" && (
            <TransactionList
              transactions={transactions}
              rupiah={rupiah}
            />
          )}

          {/* PROFILE */}
          {activePage === "profile" && (
            <div className="max-w-2xl bg-white rounded-3xl border border-slate-100 p-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700">
                AP
              </div>

              <h2 className="text-2xl font-bold mt-5">
                Ale
              </h2>

              <p className="text-sm text-slate-400">
                Nasabah BankFlow
              </p>

              <div className="mt-9 space-y-6">
                <ProfileRow label="Nama Lengkap" value="Ale" />
                <ProfileRow label="Nomor Rekening" value="123456789012" />
                <ProfileRow label="Jenis Rekening" value="Tabungan" />
                <ProfileRow label="Status Akun" value="Aktif (Simulasi)" />
              </div>
            </div>
          )}

          <footer className="text-center text-xs text-slate-400 mt-12">
            © 2026 BankFlow Digital Banking. Prototype untuk pembelajaran.
          </footer>
        </main>
      </div>
    </div>
  );
}

type StatCardProps = {
  icon: string;
  label: string;
  value: string;
  color: "green" | "red" | "blue";
  note: string;
};

function StatCard({
  icon,
  label,
  value,
  color,
  note,
}: StatCardProps) {
  const colors = {
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{label}</p>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <h3 className="text-xl font-bold mt-5 break-words">
        {value}
      </h3>

      <p className="text-xs text-slate-400 mt-2">{note}</p>
    </div>
  );
}

type TransactionListProps = {
  transactions: Transaction[];
  rupiah: (value: number) => string;
  onSeeAll?: () => void;
};

function TransactionList({
  transactions,
  rupiah,
  onSeeAll,
}: TransactionListProps) {
  return (
    <section>
      <div className="flex justify-between items-center mb-5">
        <div>
          <h3 className="font-bold text-lg">
            Riwayat Transaksi
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Aktivitas rekening kamu
          </p>
        </div>

        {onSeeAll && (
          <button
            onClick={onSeeAll}
            className="text-blue-600 text-sm font-semibold"
          >
            Lihat Semua →
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden">
        {transactions.length === 0 ? (
          <p className="text-center text-slate-400 p-8">
            Belum ada transaksi.
          </p>
        ) : (
          transactions.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-5 border-b last:border-0"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-xl ${
                  item.type === "in"
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}>
                  {item.type === "in" ? "↓" : "↑"}
                </div>

                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {item.date} · {item.category}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className={`font-bold text-sm ${
                  item.type === "in"
                    ? "text-green-600"
                    : "text-red-500"
                }`}>
                  {item.type === "in" ? "+" : "-"}
                  {rupiah(item.amount)}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Berhasil (Simulasi)
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

type ProfileRowProps = {
  label: string;
  value: string;
};

function ProfileRow({ label, value }: ProfileRowProps) {
  return (
    <div className="border-b border-slate-100 pb-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="font-semibold mt-2">{value}</p>
    </div>
  );
}
