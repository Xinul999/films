import {useGetFilms} from "@/api/generated/films.ts";
import {computed} from "vue";

export const getApiFilms = () => {
    try{
        const { data: reponse, isPending, isError, error } = useGetFilms();
        if(isError){
            throw error;
        }
        return computed(() => reponse.value?.data ?? []);
    }catch (e){
        return e;
    }
}