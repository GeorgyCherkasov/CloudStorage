import { FormEventHandler, useState } from "react";
import Input from "@/components/ui/input/Input";
import { login, registration } from "@/actions/user";
import { useAppDispatch } from "@/hooks/redux-ts";
import DefaultButton from "@/components/ui/button/DefaultButton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import { useLocation, useNavigate } from "react-router";
import { uiStrings } from "@/utils/translate";
import { Eye, EyeOff } from "lucide-react";

const Authorization = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [entropyBits, setEntropyBits] = useState(0);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const currentTab = location.pathname.endsWith("registration") ? "registration" : "login";

  const calculateEntropy = (pass: string): number => {
    if (!pass) return 0;

    const L = pass.length;

    let N = 0;
    if (/[a-z]/.test(pass)) N += 26;
    if (/[A-Z]/.test(pass)) N += 26;
    if (/[0-9]/.test(pass)) N += 10;
    if (/[^a-zA-Z0-9]/.test(pass)) N += 33;

    if (N === 0) return 0;

    // Формула E = L * log2(N)
    const entropy = L * Math.log2(N);

    return Math.round(entropy);
  };

  const getStrengthLevel = (bits: number) => {
    if (bits < 30) return { text: "Очень слабый", color: "bg-[#FF5555]", width: "20%" };
    if (bits < 50) return { text: "Слабый", color: "bg-[#FF5555]", width: "40%" };
    if (bits < 70) return { text: "Средний", color: "bg-[#FFB86C]", width: "60%" };
    if (bits < 90) return { text: "Хороший", color: "bg-[#50FA7B]", width: "80%" };
    if (bits < 128) return { text: "Сильный", color: "bg-[#50FA7B]", width: "100%" };
    return { text: "Очень сильный", color: "bg-[#BD93F9]", width: "100%" };
  };

  const onSubmitLogin: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  const onSubmitReg: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    dispatch(registration(email, password));
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-64px)] bg-[#282A36] p-4">
      <div className="w-full max-w-md mx-auto bg-[#282A36] border border-[#44475A] rounded-2xl shadow-2xl shadow-black/60 p-8 flex flex-col gap-8">
        <Tabs value={currentTab} className="w-full">
          <TabsList className="grid grid-cols-2 bg-[#44475A] border border-[#44475A] rounded-xl p-1.5 shadow-inner shadow-black/30">
            <TabsTrigger
              value="login"
              className="
                flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium
                data-[state=active]:bg-[#6272A4] data-[state=active]:text-[#F8F8F2] data-[state=active]:shadow-sm
                text-[#6272A4] hover:text-[#F8F8F2] transition-all duration-200
              "
              onClick={() => navigate("/login")}
            >
              Вход
            </TabsTrigger>
            <TabsTrigger
              value="registration"
              className="
                flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium
                data-[state=active]:bg-[#6272A4] data-[state=active]:text-[#F8F8F2] data-[state=active]:shadow-sm
                text-[#6272A4] hover:text-[#F8F8F2] transition-all duration-200
              "
              onClick={() => navigate("/registration")}
            >
              Регистрация
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="mt-6 outline-none">
            <form onSubmit={onSubmitLogin} className="flex flex-col gap-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-[#F8F8F2]">
                  {uiStrings.loginTitle}
                </h2>
              </div>

              <Input
                id="email"
                autoComplete="email"
                value={email}
                setValue={setEmail}
                type="email"
                placeholder={uiStrings.enterEmail}
                className="
                  w-full h-14 px-5 bg-[#44475A]/30 border border-[#44475A]
                  text-[#F8F8F2] placeholder:text-[#6272A4]
                  rounded-xl focus:outline-none focus:border-[#6272A4]/70
                  focus:ring-2 focus:ring-[#6272A4]/30 transition-all duration-200
                "
              />

              <div className="relative">
                <Input
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  setValue={setPassword}
                  type={showPassword ? "text" : "password"}
                  placeholder={uiStrings.enterPassword}
                  className="
                    w-full h-14 px-5 pr-12 bg-[#44475A]/30 border border-[#44475A]
                    text-[#F8F8F2] placeholder:text-[#6272A4]
                    rounded-xl focus:outline-none focus:border-[#6272A4]/70
                    focus:ring-2 focus:ring-[#6272A4]/30 transition-all duration-200
                  "
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6272A4] hover:text-[#F8F8F2] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <DefaultButton
                type="submit"
                className="
                  mt-2 bg-[#50FA7B] hover:bg-[#50FA7B]/90 active:bg-[#50FA7B]/80
                  text-[#282A36] font-medium py-3 px-6 rounded-xl
                  shadow-lg shadow-[#50FA7B]/30 transition-all duration-200
                "
              >
                {uiStrings.submit}
              </DefaultButton>
            </form>
          </TabsContent>

          <TabsContent value="registration" className="mt-6 outline-none">
            <form onSubmit={onSubmitReg} className="flex flex-col gap-6">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-[#F8F8F2]">
                  {uiStrings.registrationTitle}
                </h2>
              </div>

              <Input
                id="email"
                autoComplete="email"
                value={email}
                setValue={setEmail}
                type="email"
                placeholder={uiStrings.enterEmail}
                className="
                  w-full h-14 px-5 bg-[#44475A]/30 border border-[#44475A]
                  text-[#F8F8F2] placeholder:text-[#6272A4]
                  rounded-xl focus:outline-none focus:border-[#6272A4]/70
                  focus:ring-2 focus:ring-[#6272A4]/30 transition-all duration-200
                "
              />

              <div className="relative">
                <Input
                  id="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    const newPass = e.target.value;
                    setPassword(newPass);
                    const bits = calculateEntropy(newPass);
                    setEntropyBits(bits);
                  }}
                  type={showPassword ? "text" : "password"}
                  placeholder={uiStrings.enterPassword}
                  className="
                    w-full h-14 px-5 pr-12 bg-[#44475A]/30 border border-[#44475A]
                    text-[#F8F8F2] placeholder:text-[#6272A4]
                    rounded-xl focus:outline-none focus:border-[#6272A4]/70
                    focus:ring-2 focus:ring-[#6272A4]/30 transition-all duration-200
                  "
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6272A4] hover:text-[#F8F8F2] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Индикатор силы пароля */}
              {password.length > 0 && (
                <div className="mt-3">
                  <div className="h-2 w-full bg-[#44475A] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${getStrengthLevel(entropyBits).color}`}
                      style={{ width: getStrengthLevel(entropyBits).width }}
                    />
                  </div>
                  <p
                    className="text-xs mt-1 text-center font-medium"
                    style={{ color: getStrengthLevel(entropyBits).color.replace("bg-", "text-") }}
                  >
                    {getStrengthLevel(entropyBits).text} ({Math.round(entropyBits)} бит энтропии)
                  </p>
                </div>
              )}

              <DefaultButton
                type="submit"
                disabled={entropyBits < 60}
                className={`
                  mt-2 bg-[#50FA7B] hover:bg-[#50FA7B]/90 active:bg-[#50FA7B]/80
                  text-[#282A36] font-medium py-3 px-6 rounded-xl
                  shadow-lg shadow-[#50FA7B]/30 transition-all duration-200
                  ${entropyBits < 60 ? "opacity-50 cursor-not-allowed" : ""}
                `}
              >
                {uiStrings.submit}
              </DefaultButton>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Authorization;