"use client"
import { useEffect, useRef, useState } from "react";
import { WS_URL } from "@/config";
import { CanvasComponent } from "./Canvas";

export function RoomCanvas({ roomId }: {roomId: string}) {
    const [socket, setSocket] = useState<WebSocket |null>(null);

    useEffect(() => {
        const ws = new WebSocket(`${WS_URL}?token=${encodeURIComponent(localStorage.getItem("token") ?? "")}`);

        ws.onopen = () => {
            setSocket(ws);

            const data = JSON.stringify({
                type: "join_room",
                roomId
            })

            ws.send(data)
        }
    }, [])


    if(!socket) {
        return <div>
            Connecting to server....
        </div>
    }

    return <div>
        <CanvasComponent roomId = {roomId} socket={socket} />
    </div>
}