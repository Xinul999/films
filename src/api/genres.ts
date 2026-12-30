import {useGetGenres} from "@/api/generated/films.ts";
import {computed} from "vue";

export const getApiGenres = () => {
    try{
        const { data: reponse, isPending, isError, error } = useGetGenres();
        if(isError){
            throw error;
        }
        return computed(() => reponse.value?.data ?? []);
    }catch (e){
        return e;
    }
}