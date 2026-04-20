-- NEX LOGO SYSTEM (CLEAN VERSION - NO KEY)

print("🔥 NEX LOGO SYSTEM STARTED (CLEAN MODE)")

-- 🎮 Open menu request
RegisterNetEvent("nex:requestOpen")
AddEventHandler("nex:requestOpen", function()
    local src = source

    --
    TriggerClientEvent("nex:openMenu", src)

    if Config and Config.Debug then
        print("📂 Menu opened for player:", src)
    end
end)

-- 🧹 Player dropped cleanup (optional safe logging)
AddEventHandler("playerDropped", function(reason)
    local src = source

    if Config and Config.Debug then
        print("🚪 Player left:", src, "Reason:", reason)
    end
end)