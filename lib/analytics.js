(function (scope) {
  "use strict";

  function todayStr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  const byUsername = (a, b) => (a.username || "").localeCompare(b.username || "");

  function asList(value) {
    return Array.isArray(value) ? value : [];
  }

  function slimUser(u) {
    return {
      id: u.id,
      username: u.username,
      full_name: u.full_name,
      profile_pic_url: u.profile_pic_url,
      is_verified: u.is_verified,
      is_private: u.is_private
    };
  }

  function parseSnapshot(date, raw) {
    const following = Array.isArray(raw?.following) ? raw.following.filter((u) => u && u.id) : [];
    const followers = Array.isArray(raw?.followers) ? raw.followers.filter((u) => u && u.id) : null;
    return {
      date,
      version: Number(raw?.version) || 1,
      savedAt: raw?.savedAt || "",
      following,
      followers,
      followingCount: following.length,
      followersCount: followers ? followers.length : null
    };
  }

  function snapshotPayload(following, followers) {
    const followingList = asList(following);
    const followerList = followers ? asList(followers) : null;
    return {
      version: 2,
      savedAt: new Date().toISOString(),
      date: todayStr(),
      counts: { following: followingList.length, followers: followerList ? followerList.length : null },
      following: followingList.map(slimUser),
      followers: followerList ? followerList.map(slimUser) : null
    };
  }

  function idSet(list) {
    return new Set((list || []).map((u) => u.id));
  }

  function diffLists(before, after) {
    const beforeIds = idSet(before);
    const afterIds = idSet(after);
    return {
      gained: (after || []).filter((u) => !beforeIds.has(u.id)).sort(byUsername),
      lost: (before || []).filter((u) => !afterIds.has(u.id)).sort(byUsername)
    };
  }

  function latestSnapshot(history) {
    const list = asList(history);
    let best = null;
    list.forEach((s) => {
      if (!best || s.date > best.date || (s.date === best.date && String(s.savedAt || "") > String(best.savedAt || ""))) best = s;
    });
    return best;
  }

  function computeAnalytics(following, followers, history, asOf, baseline) {
    const followingList = asList(following);
    const followerList = followers ? asList(followers) : null;
    const snapshots = asList(history);
    const followingIds = idSet(followingList);
    const followerIds = followerList ? idSet(followerList) : null;
    const today = asOf || todayStr();

    const mutuals = followerList ? followingList.filter((u) => followerIds.has(u.id)).sort(byUsername) : [];
    const nonFollowers = followerList
      ? followingList.filter((u) => !followerIds.has(u.id)).sort(byUsername)
      : followingList.filter((u) => !u.follows_viewer).sort(byUsername);
    const fans = followerList ? followerList.filter((u) => !followingIds.has(u.id)).sort(byUsername) : [];

    let previous;
    if (baseline !== undefined) previous = baseline;
    else if (asOf) previous = [...snapshots].reverse().find((s) => s.date !== today) || null;
    else previous = latestSnapshot(snapshots);
    let changes = null;
    if (previous) {
      const followingDiff = diffLists(previous.following, followingList);
      const followerDiff = previous.followers && followerList
        ? diffLists(previous.followers, followerList)
        : null;
      changes = {
        date: previous.date,
        vanished: followingDiff.lost,
        newFollowing: followingDiff.gained,
        lostFollowers: followerDiff ? followerDiff.lost : null,
        newFollowers: followerDiff ? followerDiff.gained : null,
        followerDataMissing: !followerDiff
      };
    }

    const timeline = snapshots.map((s) => ({
      date: s.date,
      following: s.followingCount,
      followers: s.followersCount
    }));
    const todayPoint = {
      date: today,
      following: followingList.length,
      followers: followerList ? followerList.length : null
    };
    const idx = timeline.findIndex((p) => p.date === today);
    if (idx >= 0) timeline[idx] = todayPoint; else timeline.push(todayPoint);

    return {
      generatedAt: today,
      followingCount: followingList.length,
      followersCount: followerList ? followerList.length : null,
      mutuals,
      nonFollowers,
      fans,
      changes,
      previousDate: previous ? previous.date : null,
      timeline,
      followerDataAvailable: Boolean(followerList)
    };
  }

  function snapshotLooksBroken(following, history) {
    const followingList = asList(following);
    const snapshots = asList(history);
    if (!followingList.length) return true;
    const today = todayStr();
    const previous = [...snapshots].reverse().find((s) => s.date !== today);
    if (!previous || previous.followingCount < 20) return false;
    return followingList.length < previous.followingCount * 0.6;
  }

  scope.MaslyonAnalytics = {
    todayStr,
    slimUser,
    parseSnapshot,
    latestSnapshot,
    snapshotPayload,
    idSet,
    diffLists,
    computeAnalytics,
    snapshotLooksBroken
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
