import { decryptFile, uploadFileEncrypted } from "@/actions/file";
import { ArrowRight, X, Eye, EyeOff } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";
import DefaultButton from "@/components/ui/button/DefaultButton";
import Input from "@/components/ui/input/Input";
import { hideAskPass, setCryptPass } from "@/reducers/cryptReducer";
import { uiStrings } from "@/utils/translate";
import { useState } from "react";

export const AskPass = () => {
  const dispatch = useAppDispatch();
  const { isModalOpen, uploadFile, downloadFile, cryptPass, currentAction } =
    useAppSelector((state) => state.crypt);

  const [showPassword, setShowPassword] = useState(false);
  const [entropyBits, setEntropyBits] = useState(0);

  const calculateEntropy = (pass: string): number => {
    if (!pass) return 0;

    const L = pass.length;

    let N = 0;
    if (/[a-z]/.test(pass)) N += 26;
    if (/[A-Z]/.test(pass)) N += 26;
    if (/[0-9]/.test(pass)) N += 10;
    if (/[^a-zA-Z0-9]/.test(pass)) N += 33;

    if (N === 0) return 0;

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

  const labelText = currentAction === "upload"
    ? "Введите пароль для шифрования файла"
    : "Введите пароль для расшифровки файла";

  return (
    <div
      className={`fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-200 ${
        isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => dispatch(hideAskPass())}
    >
      <div
        className={`w-full max-w-lg mx-4 sm:mx-6 bg-[#282A36] border border-[#44475A] rounded-2xl shadow-2xl shadow-black/60 p-8 flex flex-col gap-6 transform transition-all duration-300 ${
          isModalOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Фраза + крестик строго на одной строке */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-[#F8F8F2] truncate flex-1">
            {labelText}
          </h2>
          <button
            onClick={() => dispatch(hideAskPass())}
            className="p-2 rounded-lg text-[#6272A4] hover:text-[#F8F8F2] hover:bg-[#44475A]/50 transition-colors flex-shrink-0"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Input
                type={showPassword ? "text" : "password"}
                id="passphrase"
                autoComplete="off"
                placeholder={uiStrings.enterEncryptionKey}
                value={cryptPass}
                onChange={(e) => {
                  const newPass = e.target.value;
                  dispatch(setCryptPass(newPass));
                  const bits = calculateEntropy(newPass);
                  setEntropyBits(bits);
                }}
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
              text=""
              variant="primary"
              size="lg"
              className={`
                h-14 w-14 min-w-0 p-0 bg-[#50FA7B]/20 hover:bg-[#50FA7B]/40
                text-[#50FA7B] hover:text-white rounded-xl transition-all duration-200
                flex items-center justify-center shadow-sm hover:shadow-md
                hover:shadow-[#50FA7B]/30
                ${entropyBits < 60 ? "opacity-50 cursor-not-allowed" : ""}
              `}
              onClick={() => {
                if (currentAction === "upload") {
                  dispatch(uploadFileEncrypted(uploadFile!, cryptPass));
                } else if (currentAction === "download") {
                  decryptFile(downloadFile!, cryptPass);
                }
                dispatch(hideAskPass());
              }}
              disabled={entropyBits < 60}
            >
              <ArrowRight size={24} />
            </DefaultButton>
          </div>

          {cryptPass.length > 0 && (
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
        </div>
      </div>
    </div>
  );
};