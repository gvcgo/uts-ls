import PlaylistsColumns from '../../../android/provider/MediaStore/Audio/PlaylistsColumns';
import ArtistColumns from '../../../android/provider/MediaStore/Audio/ArtistColumns';
import Genres from '../../../android/provider/MediaStore/Audio/Genres';
import AlbumColumns from '../../../android/provider/MediaStore/Audio/AlbumColumns';
import GenresColumns from '../../../android/provider/MediaStore/Audio/GenresColumns';
import AudioColumns from '../../../android/provider/MediaStore/Audio/AudioColumns';
import Playlists from '../../../android/provider/MediaStore/Audio/Playlists';
import Albums from '../../../android/provider/MediaStore/Audio/Albums';
import Class from '../../../java/lang/Class';
import Radio from '../../../android/provider/MediaStore/Audio/Radio';
import Media from '../../../android/provider/MediaStore/Audio/Media';
import Artists from '../../../android/provider/MediaStore/Audio/Artists';
export default class Audio {
    public static class: Class<Audio>;
    static AlbumColumns: typeof AlbumColumns;
    static PlaylistsColumns: typeof PlaylistsColumns;
    static Media: typeof Media;
    static Radio: typeof Radio;
    static GenresColumns: typeof GenresColumns;
    static ArtistColumns: typeof ArtistColumns;
    static Albums: typeof Albums;
    static Playlists: typeof Playlists;
    static Genres: typeof Genres;
    static Artists: typeof Artists;
    static AudioColumns: typeof AudioColumns;
    public constructor();
    public static keyFor(param0: string): string;
}
