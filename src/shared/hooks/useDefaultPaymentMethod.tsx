import { PaymentKind } from "../interfaces";
import { useSocket, useUser } from "../../providers";
import { useEffect, useState } from "react";

const initialError = {
  server: "",
  socket: false,
  user: false,
};

export const useDefaultPaymentMethod = () => {
  const { socket } = useSocket();
  const { user, setUser } = useUser();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState(initialError);

  useEffect(() => {
    if (!socket) return;

    socket.on("user:card:default:success", (user) => {
      setUser(user);
      setSuccess(true);
      setLoading(null);
    });
    socket.on("user:card:default:fail", (msg) => {
      setError((prev) => ({ ...prev, server: msg }));
      setLoading(null);
    });

    socket.on("user:bank:default:success", (user) => {
      setUser(user);
      setSuccess(true);
      setLoading(null);
    });
    socket.on("user:bank:default:fail", (msg) => {
      setError((prev) => ({ ...prev, server: msg }));
      setLoading(null);
    });
  }, [socket]);

  const setAsDefault = (paymentId: string, type: PaymentKind) => {
    if (loading) return;

    if (!socket) return setError((prev) => ({ ...prev, socket: true }));

    if (!user) return setError((prev) => ({ ...prev, user: true }));

    setSuccess(false);
    setLoading(paymentId);

    let route = "user:";

    const data = {
      paymentId,
      userId: user.userId,
    };

    if (type === PaymentKind.Card) route += "card";

    if (type === PaymentKind.Bank) route += "bank";

    route += ":default";

    socket.emit(route, data);
  };

  return {
    setAsDefault,
    error,
    success,
    loading,
  };
};
