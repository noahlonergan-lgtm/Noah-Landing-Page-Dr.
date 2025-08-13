export function Card({className="",children}){return <div className={`rounded-2xl border bg-white ${className}`}>{children}</div>}
export function CardHeader({className="",children}){return <div className={`p-6 ${className}`}>{children}</div>}
export function CardTitle({className="",children}){return <div className={`text-xl font-semibold ${className}`}>{children}</div>}
export function CardContent({className="",children}){return <div className={`p-6 pt-0 ${className}`}>{children}</div>}
