import { useToast } from "../context/ToastContext";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

const Toast = () => {
    const { toasts, removeToast } = useToast();

    const getIcon = (type) => {
        switch (type) {
            case "success":
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case "error":
                return <XCircle className="h-5 w-5 text-red-500" />;
            case "info":
                return <Info className="h-5 w-5 text-blue-500" />;
            default:
                return <CheckCircle className="h-5 w-5 text-green-500" />;
        }
    };

    const getStyles = (type) => {
        switch (type) {
            case "success":
                return "bg-white border-green-500 text-gray-900";
            case "error":
                return "bg-white border-red-500 text-gray-900";
            case "info":
                return "bg-white border-blue-500 text-gray-900";
            default:
                return "bg-white border-green-500 text-gray-900";
        }
    };

    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-20 right-4 z-[100] flex flex-col gap-2">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border-l-4 ${getStyles(
                        toast.type
                    )} animate-slideInRight backdrop-blur-sm`}
                    style={{ minWidth: "300px" }}
                >
                    {getIcon(toast.type)}
                    <span className="flex-1 font-medium text-sm">{toast.message}</span>
                    <button
                        onClick={() => removeToast(toast.id)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Toast;
