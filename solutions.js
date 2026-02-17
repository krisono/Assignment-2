function task1_artistCategorization(data) {
    const totals = data.reduce((acc, song) => {
        acc[song.artist] = (acc[song.artist] || 0) + song.streams;
        return acc;
    }, {});

    const result = Object.keys(totals).map(artist => {
        const totalStreams = totals[artist];
        let tier = "Silver";
        if (totalStreams >= 10000000) tier = "Platinum";
        else if (totalStreams >= 5000000) tier = "Gold";
        
        return { artist, totalStreams, tier };
    });

    return result.sort((a, b) => b.totalStreams - a.totalStreams);
}

function task2_genreMetrics(data) {
    const genres = data.reduce((acc, song) => {
        if (!acc[song.genre]) {
            acc[song.genre] = { totalStreams: 0, totalRating: 0, songCount: 0 };
        }
        acc[song.genre].totalStreams += song.streams;
        acc[song.genre].totalRating += song.rating;
        acc[song.genre].songCount += 1;
        return acc;
    }, {});

    const result = {};
    Object.keys(genres).forEach(genre => {
        const avgStreams = Math.round(genres[genre].totalStreams / genres[genre].songCount);
        const avgRating = parseFloat((genres[genre].totalRating / genres[genre].songCount).toFixed(2));
        const engagementScore = parseFloat(((avgStreams / 1000000) * avgRating).toFixed(2));
        
        result[genre] = { avgStreams, avgRating, songCount: genres[genre].songCount, engagementScore };
    });

    return result;
}

function task3_peakWindow(data) {
    let best = { startIndex: 0, endIndex: 3, songs: [], totalScore: 0 };

    for (let i = 0; i <= data.length - 4; i++) {
        const fourSongs = data.slice(i, i + 4);
        const score = fourSongs.reduce((sum, song) => sum + (song.streams / 1000) + (song.rating * 500), 0);

        if (score > best.totalScore) {
            best = {
                startIndex: i,
                endIndex: i + 3,
                songs: fourSongs.map(song => song.title),
                totalScore: Math.round(score)
            };
        }
    }

    return best;
}

function task4_artistDiversity(data) {
    const artists = data.reduce((acc, song) => {
        if (!acc[song.artist]) acc[song.artist] = {};
        if (!acc[song.artist][song.genre]) acc[song.artist][song.genre] = { totalStreams: 0, songCount: 0 };
        
        acc[song.artist][song.genre].totalStreams += song.streams;
        acc[song.artist][song.genre].songCount += 1;
        return acc;
    }, {});

    const result = Object.keys(artists).map(artist => {
        const genres = Object.keys(artists[artist]);
        const genreCount = genres.length;

        let bestGenre = genres[0];
        let bestGenreAvgStreams = Math.round(artists[artist][bestGenre].totalStreams / artists[artist][bestGenre].songCount);

        genres.forEach(genre => {
            const avgStreams = Math.round(artists[artist][genre].totalStreams / artists[artist][genre].songCount);
            if (avgStreams > bestGenreAvgStreams) {
                bestGenre = genre;
                bestGenreAvgStreams = avgStreams;
            }
        });

        return { artist, genres, genreCount, bestGenre, bestGenreAvgStreams };
    });

    return result.filter(a => a.genreCount >= 3).sort((a, b) => b.genreCount - a.genreCount);
}

function task5_premiumPlaylist(data) {
    return data
        .filter(song => song.rating >= 4.3 && song.streams >= 2000000 && song.duration >= 180 && song.duration <= 240)
        .map(song => ({
            title: song.title,
            artist: song.artist,
            qualityScore: parseFloat(((song.rating * 2) + (song.streams / 500000)).toFixed(2))
        }))
        .sort((a, b) => b.qualityScore - a.qualityScore)
        .slice(0, 10);
}

document.addEventListener('DOMContentLoaded', function() {
    const task1Result = task1_artistCategorization(listeningData);
    document.getElementById('task1Answer').innerHTML = JSON.stringify(task1Result, null, 2);

    const task2Result = task2_genreMetrics(listeningData);
    document.getElementById('task2Answer').innerHTML = JSON.stringify(task2Result, null, 2);

    const task3Result = task3_peakWindow(listeningData);
    document.getElementById('task3Answer').innerHTML = JSON.stringify(task3Result, null, 2);

    const task4Result = task4_artistDiversity(listeningData);
    document.getElementById('task4Answer').innerHTML = JSON.stringify(task4Result, null, 2);

    const task5Result = task5_premiumPlaylist(listeningData);
    document.getElementById('task5Answer').innerHTML = JSON.stringify(task5Result, null, 2);
});
