local menuOpen = false

-- 🎮 Open menu request
RegisterCommand("logo", function()
    TriggerServerEvent("nex:requestOpen")
end)

-- 📂 Open menu
RegisterNetEvent("nex:openMenu")
AddEventHandler("nex:openMenu", function()
    if menuOpen then return end

    menuOpen = true
    SetNuiFocus(true, true)

    SendNUIMessage({
        action = "open"
    })
end)

-- ❌ Close menu
RegisterNUICallback("close", function(data, cb)
    if not menuOpen then
        cb("ok")
        return
    end

    menuOpen = false

    SetNuiFocus(false, false)

    SendNUIMessage({
        action = "close"
    })

    cb("ok")
end)

-- ⌨️ Keybind
RegisterKeyMapping('logo', 'NEX LOGO', 'keyboard', 'F6')

print("🔥 NEX CLIENT LOADED (NO KEY VERSION)")