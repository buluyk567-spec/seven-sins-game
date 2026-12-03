# State

This folder represents mutable facts for the current playthrough: player stats, active sin, equipment, owned item instances, recruited companions, active party membership, opened chests, defeated bosses, activated waypoints, visited regions, story flags, quest progress, and NPC disposition.

Keep static definitions in src/data/. State must be serializable for the future local save system. Active companion party capacity remains undecided.
